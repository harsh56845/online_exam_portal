import base64
import json

def create_token(data: dict) -> str:
    json_str = json.dumps(data)
    token_bytes = base64.b64encode(json_str.encode('utf-8'))
    return token_bytes.decode('utf-8')

def decode_token(token: str) -> dict:
    try:
        decoded_bytes = base64.b64decode(token.encode('utf-8'))
        return json.loads(decoded_bytes.decode('utf-8'))
    except Exception:
        return None

