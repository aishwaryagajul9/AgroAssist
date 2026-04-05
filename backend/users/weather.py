import requests

API_KEY = "447825553e2cd8c3cbca5c13c2222b0b"

def get_weather(city):
    url = f"https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units=metric"

    response = requests.get(url)
    data = response.json()

    if response.status_code == 200:
        first = data["list"][0]

        return {
            "city": data["city"]["name"],
            "temperature": first["main"]["temp"],
            "humidity": first["main"]["humidity"],
            "rainfall": first.get("rain", {}).get("3h", 0)
        }

    return None