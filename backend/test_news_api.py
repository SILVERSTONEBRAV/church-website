import requests
import json

BASE_URL = 'http://localhost:8000/api'

def test_add_news():
    # 1. Login
    print("Logging in...")
    login_data = {
        "username": "admin_test",
        "password": "password123"
    }
    try:
        response = requests.post(f'{BASE_URL}/token/', json=login_data)
        response.raise_for_status()
        tokens = response.json()
        access_token = tokens['access']
        print("Login successful.")
    except Exception as e:
        print(f"Login failed: {e}")
        if response:
            print(response.text)
        return

    # 2. Add News
    print("Adding News...")
    headers = {
        'Authorization': f'Bearer {access_token}'
    }
    
    # Using multipart/form-data as the frontend does
    data = {
        'title': 'Test News from Script',
        'date': '2024-01-01',
        'content': 'This is a test content.'
    }
    # We won't send an image for now to test basic functionality
    
    try:
        response = requests.post(f'{BASE_URL}/news/', data=data, headers=headers)
        if response.status_code == 201:
            print("News added successfully!")
            print(response.json())
        else:
            print(f"Failed to add news. Status code: {response.status_code}")
            print(response.text)
    except Exception as e:
        print(f"Error adding news: {e}")

if __name__ == '__main__':
    test_add_news()
