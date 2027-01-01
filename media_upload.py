"""ALVEE অ্যাডমিন: ছবি/ভিডিও আপলোড (Telegram-এ স্টোর) + পাবলিক /api/content"""
import hashlib
import hmac
import os
from pathlib import Path

import requests
from flask import abort, jsonify, request, send_file

MAX_BYTES = 20 * 1024 * 1024  # Telegram bot 20 MB-এর বড় ফাইল ফেরত দিতে পারে না
TYPES = {
    "jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png",
    "gif": "image/gif", "webp": "image/webp",
    "mp4": "video/mp4", "webm": "video/webm",
}


def init_upload(app, logged_in, telegram_api, load_content, channel_id, base_dir):
    cache_dir = Path(base_dir) / "static" / "admin_media"
    cache_dir.mkdir(parents=True, exist_ok=True)

    def sign(name):
        key = str(app.secret_key).encode()
        return hmac.new(key, name.encode(), hashlib.sha256).hexdigest()[:24]

    def cache_path(name):
        ext = name.rsplit(".", 1)[-1]
        return cache_dir / (hashlib.sha256(name.encode()).hexdigest() + "." + ext)

    def store(path, data):
        tmp = path.with_name(path.name + "." + os.urandom(4).hex())
        tmp.write_bytes(data)
        tmp.replace(path)

    @app.post("/api/admin/upload")
    def admin_upload():
        if not logged_in():
            return jsonify(error="লগইন করুন।"), 401
        if request.headers.get("X-Admin") != "1":
            return jsonify(error="ভুল অনুরোধ।"), 400
        if (request.content_length or 0) > MAX_BYTES:
            return jsonify(error="File too big"), 413
        original = requests.utils.unquote(request.headers.get("X-Filename", ""))
        ext = original.rsplit(".", 1)[-1].lower()
        if ext not in TYPES:
            return jsonify(error="Only jpg, png, gif, webp, mp4, webm"), 415
        data = request.get_data()
        if not data:
            return jsonify(error="Empty file"), 400
        if len(data) > MAX_BYTES:
            return jsonify(error="File too big"), 413
        try:
            msg = telegram_api(
                "sendDocument",
                data={
                    "chat_id": channel_id,
                    # caption থাকলে ফাইলটা পাবলিক collection-এ যায় না
                    "caption": "#adminmedia",
                    "disable_notification": "true",
                    "disable_content_type_detection": "true",
                },
                files={"document": ("upload." + ext, data, TYPES[ext])},
            )
            item = (msg.get("document") or msg.get("video")
                    or msg.get("animation") or msg.get("sticker") or {})
            name = item["file_id"] + "." + ext
        except Exception as exc:
            print("[Upload] Telegram error:", type(exc).__name__, flush=True)
            return jsonify(error="Telegram upload failed"), 503
        try:
            store(cache_path(name), data)
        except OSError as exc:
            print("[Upload] cache write failed:", exc)
        return jsonify(url=f"https://{request.host}/media/{sign(name)}/{name}")

    @app.get("/media/<sig>/<name>")
    def admin_media(sig, name):
        if not hmac.compare_digest(sig.encode(), sign(name).encode()):
            abort(404)
        file_id, _, ext = name.rpartition(".")
        if ext not in TYPES:
            abort(404)
        path = cache_path(name)
        if not path.is_file():  # নতুন deploy-এর পর Telegram থেকে আবার আনে
            try:
                info = telegram_api("getFile", data={"file_id": file_id})
                token = os.environ.get("BOT_TOKEN", "").strip()
                r = requests.get(
                    f"https://api.telegram.org/file/bot{token}/{info['file_path']}",
                    timeout=120,
                )
                r.raise_for_status()
                store(path, r.content)
            except Exception as exc:
                # token যেন log-এ না যায়, তাই শুধু error-এর ধরন
                print("[Upload] fetch failed:", type(exc).__name__, flush=True)
                abort(502)
        return send_file(path, mimetype=TYPES[ext], conditional=True, max_age=604800)

    @app.get("/api/content")
    def public_content_alias():
        try:
            return jsonify(load_content())
        except Exception as exc:
            print("[Upload] content load failed:", type(exc).__name__)
            return jsonify({}), 503
