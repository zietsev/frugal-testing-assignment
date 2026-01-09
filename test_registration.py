from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import os

# -------------------------
# Path Setup
# -------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
SCREENSHOT_DIR = os.path.join(BASE_DIR, "../screenshots")

if not os.path.exists(SCREENSHOT_DIR):
    os.makedirs(SCREENSHOT_DIR)

# -------------------------
# Chrome Setup
# -------------------------
service = Service(os.path.join(BASE_DIR, "chromedriver.exe"))
driver = webdriver.Chrome(service=service)
driver.maximize_window()

wait = WebDriverWait(driver, 10)

# -------------------------
# Open Application
# -------------------------
driver.get("http://127.0.0.1:5500/index.html")
print("Page URL:", driver.current_url)
print("Page Title:", driver.title)

# -------------------------
# FLOW A: Negative Scenario
# -------------------------
driver.find_element(By.ID, "firstName").send_keys("Test")
# Last Name intentionally skipped
driver.find_element(By.ID, "email").send_keys("test@gmail.com")
driver.find_element(By.ID, "phone").send_keys("9876543210")
driver.find_element(By.ID, "age").send_keys("22")
driver.find_element(By.XPATH, "//input[@value='Male']").click()

driver.find_element(By.ID, "country").send_keys("India")
wait.until(EC.element_to_be_clickable((By.ID, "state"))).send_keys("Maharashtra")
wait.until(EC.element_to_be_clickable((By.ID, "city"))).send_keys("Mumbai")

driver.find_element(By.ID, "password").send_keys("Password123")
driver.find_element(By.ID, "confirmPassword").send_keys("Password123")
driver.find_element(By.ID, "terms").click()

# Trigger validation
driver.find_element(By.ID, "submitBtn").click()

# Wait for error state
wait.until(EC.visibility_of_element_located((By.ID, "lastNameError")))
driver.save_screenshot(os.path.join(SCREENSHOT_DIR, "error-state.png"))
print("Negative scenario tested")

# -------------------------
# FLOW B: Positive Scenario
# -------------------------
driver.find_element(By.ID, "lastName").send_keys("User")

driver.find_element(By.ID, "submitBtn").click()

wait.until(EC.visibility_of_element_located((By.ID, "successMessage")))
driver.save_screenshot(os.path.join(SCREENSHOT_DIR, "success-state.png"))
print("Positive scenario tested")

# -------------------------
# FLOW C: Logic Validation
# -------------------------
driver.refresh()

wait.until(EC.visibility_of_element_located((By.ID, "password")))

driver.find_element(By.ID, "password").send_keys("weak")
driver.find_element(By.ID, "confirmPassword").send_keys("wrong")

wait.until(EC.visibility_of_element_located((By.ID, "confirmPasswordError")))
driver.save_screenshot(os.path.join(SCREENSHOT_DIR, "password-mismatch.png"))
print("Logic validation tested")

# -------------------------
# Close Browser
# -------------------------
time.sleep(2)
driver.quit()
