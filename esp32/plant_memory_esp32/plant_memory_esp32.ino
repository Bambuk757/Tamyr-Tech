#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

const char* ssid     = "Galaxy S22 ACB0";      // сеть 2.4 ГГц
const char* password = "11111111";

// Адрес БЭКЕНДА (сервис Tamyr-Tech на Render), не сайта
const char* serverName = "https://Tamyr-Tech.onrender.com/api/sensors";

LiquidCrystal_I2C lcd(0x27, 16, 2);
#define DHTPIN 4
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);

const int soilPin = 34;
const int airValue = 4095;
const int waterValue = 1800;
const int plantId = 5; // ID растения на сайте

void connectWiFi() {
  WiFi.mode(WIFI_STA);
  WiFi.begin(ssid, password);
  unsigned long start = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - start < 15000) {
    delay(500);
    Serial.print(".");
  }
  Serial.println(WiFi.status() == WL_CONNECTED ? "\nWiFi Connected!" : "\nWiFi failed");
}

String val(float v) { return isnan(v) ? "null" : String(v, 1); }

void setup() {
  Serial.begin(115200);
  lcd.init();
  lcd.backlight();
  dht.begin();
  lcd.setCursor(0, 0);
  lcd.print("Connecting WiFi");
  connectWiFi();
  lcd.clear();
  lcd.print(WiFi.status() == WL_CONNECTED ? "WiFi Connected!" : "No WiFi");
  delay(2000);
  lcd.clear();
}

void loop() {
  int rawSoil = analogRead(soilPin);
  int soilPercent = constrain(map(rawSoil, airValue, waterValue, 0, 100), 0, 100);
  float h = dht.readHumidity();
  float t = dht.readTemperature();

  lcd.setCursor(0, 0);
  lcd.print("T:");
  if (isnan(t)) lcd.print("--"); else lcd.print((int)t);
  lcd.print("C H:");
  if (isnan(h)) lcd.print("--"); else lcd.print((int)h);
  lcd.print("%   ");
  lcd.setCursor(0, 1);
  lcd.print("Soil: ");
  lcd.print(soilPercent);
  lcd.print("%     ");

  if (WiFi.status() != WL_CONNECTED) connectWiFi();

  if (WiFi.status() == WL_CONNECTED) {
    WiFiClientSecure client;
    client.setInsecure(); // без проверки сертификата, для демо
    HTTPClient http;
    http.setTimeout(15000); // Render может просыпаться около минуты

    if (http.begin(client, serverName)) {
      http.addHeader("Content-Type", "application/json");
      // http.addHeader("X-API-Key", "ваш_SENSOR_API_KEY"); // если задан на Render

      String json = "{\"plant_id\":" + String(plantId) +
                    ",\"soil_moisture\":" + String(soilPercent) +
                    ",\"temperature\":" + val(t) +
                    ",\"air_humidity\":" + val(h) + "}";
      int code = http.POST(json);
      Serial.printf("HTTP %d\n", code);
      if (code > 0) Serial.println(http.getString());
      http.end();
    } else {
      Serial.println("HTTPS begin failed");
    }
  }
  delay(10000);
}
