"""Biblioteca pequena, usando somente a biblioteca padrão de Python."""
import json
import os
from urllib.request import Request, urlopen
from urllib.error import HTTPError

class IssueApi:
    ROBOT_LIBRARY_SCOPE = "SUITE"
    def api_request(self, method, path, payload=None):
        base = os.environ.get("BASE_URL", "http://localhost:3000")
        data = None if payload is None else json.dumps(payload).encode()
        request = Request(base + path, data=data, method=method, headers={"Content-Type":"application/json"})
        try:
            with urlopen(request, timeout=10) as response:
                raw=response.read()
                return response.status, json.loads(raw) if raw else None
        except HTTPError as response:
            return response.code, json.loads(response.read())
