import requests
import json
import os

BASE_URL = "http://localhost:8000/api"
LOGIN_URL = f"{BASE_URL}/token/"
EVENTS_URL = f"{BASE_URL}/events/"
NEWS_URL = f"{BASE_URL}/news/"

def test_media_upload():
    # 1. Login
    print("Logging in...")
    try:
        response = requests.post(LOGIN_URL, json={"username": "admin", "password": "adminpass"})
        if response.status_code != 200:
            print(f"Login failed: {response.status_code} - {response.text}")
            return
        
        token = response.json().get("access")
        headers = {"Authorization": f"Bearer {token}"}
        print("Login successful.")

        # 2. Add Event with Image
        print("Adding Event with Image...")
        event_data = {
            "title": "API Media Event",
            "date": "2025-12-31T20:00:00Z",
            "description": "Event with image."
        }
        
        with open('test_image.png', 'rb') as f:
            files = {'image': ('test_image.png', f, 'image/png')}
            resp_event = requests.post(EVENTS_URL, data=event_data, files=files, headers=headers)
        
        if resp_event.status_code == 201:
            print("Event with image added successfully.")
            print(f"Image URL: {resp_event.json().get('image')}")
        else:
            print(f"Failed to add event with image: {resp_event.status_code} - {resp_event.text}")

        # 3. Add News with Image
        print("Adding News with Image...")
        news_data = {
            "title": "API Media News",
            "date": "2025-12-07",
            "content": "News with image."
        }
        
        with open('test_image.png', 'rb') as f:
            files = {'image': ('test_image.png', f, 'image/png')}
            resp_news = requests.post(NEWS_URL, data=news_data, files=files, headers=headers)
        
        if resp_news.status_code == 201:
            print("News with image added successfully.")
            print(f"Image URL: {resp_news.json().get('image')}")
        else:
            print(f"Failed to add news with image: {resp_news.status_code} - {resp_news.text}")

    except Exception as e:
        print(f"Exception: {e}")

if __name__ == "__main__":
    test_media_upload()
