import os
import sys

# cPanel/Passenger execution path adjustment
# Add the 'backend' directory to sys.path so we can import the project
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'backend'))

# Import the WSGI application from backend/backend/wsgi.py
# The 'backend' folder inside 'backend' dir is the django project package
from backend.wsgi import application
