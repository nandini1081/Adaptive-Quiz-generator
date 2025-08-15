from backend.app import app
from vercel_wsgi import make_serverless_response
import logging
import traceback

logger = logging.getLogger()
logger.setLevel(logging.INFO)

# Wrap Flask app for Vercel serverless
def handler(event, context):
    try:
        response = make_serverless_response(app)
        return response
    except Exception as e:
        logger.error(f"Exception in handler: {e}")
        logger.error(traceback.format_exc())
        # Return a 500 response with error message
        return {
            "statusCode": 500,
            "body": "Internal Server Error"
        }
