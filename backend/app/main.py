import json
import logging
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

import clips
from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.openapi.docs import get_swagger_ui_html
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from app.api.v1.routes import router
from app.core.config import ROOT
from app.database.runtime import initialize
from app.inference.engine import InferenceFailure
from app.repositories.store import Conflict, Missing


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    initialize()
    yield


app = FastAPI(
    title="KO14 — Indigenous Engineering Intelligence",
    version="1.0.0",
    docs_url=None,
    redoc_url=None,
    lifespan=lifespan,
    description="Ancient roots. Living knowledge. Modern reasoning. Preliminary consultation and reviewed evidence acquisition.",
)
app.include_router(router)
app.mount(
    "/assets/swagger",
    StaticFiles(directory=ROOT / "app/static/swagger"),
    name="swagger-assets",
)


@app.get("/docs", include_in_schema=False)
def docs():
    return get_swagger_ui_html(
        openapi_url="/openapi.json",
        title="KO14 API",
        swagger_js_url="/assets/swagger/swagger-ui-bundle.js",
        swagger_css_url="/assets/swagger/swagger-ui.css",
        swagger_favicon_url="/assets/swagger/favicon-32x32.png",
        swagger_ui_parameters={"validatorUrl": None},
    )


@app.middleware("http")
async def audit(request: Request, call_next):
    response = await call_next(request)
    logging.getLogger("uvicorn.error").info(
        json.dumps(
            {
                "method": request.method,
                "path": request.url.path,
                "status": response.status_code,
            }
        )
    )
    return response


@app.exception_handler(RequestValidationError)
async def invalid(_: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "error": "invalid_input",
            "detail": [
                {"field": list(e["loc"]), "message": e["msg"]} for e in exc.errors()
            ],
        },
    )


@app.exception_handler(HTTPException)
async def forbidden(_: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": "http_error", "detail": exc.detail},
    )


@app.exception_handler(Missing)
async def missing(_: Request, exc: Missing):
    return JSONResponse(
        status_code=404, content={"error": "missing", "detail": str(exc)}
    )


@app.exception_handler(Conflict)
async def conflict(_: Request, exc: Conflict):
    return JSONResponse(
        status_code=409, content={"error": "conflict", "detail": str(exc)}
    )


@app.exception_handler(clips.CLIPSError)
@app.exception_handler(InferenceFailure)
async def engine_error(_: Request, exc: Exception):
    logging.getLogger("uvicorn.error").exception("CLIPS evaluation failed")
    return JSONResponse(
        status_code=503,
        content={
            "error": "inference_failure",
            "detail": "Could not finish bounded inference",
        },
    )
