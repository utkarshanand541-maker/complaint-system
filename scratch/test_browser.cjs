const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  console.log("Launching local Chrome browser...");
  let chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (!fs.existsSync(chromePath)) {
    chromePath = 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe';
  }
  if (!fs.existsSync(chromePath)) {
    console.error("Local Chrome executable not found at typical paths. Exiting.");
    process.exit(1);
  }
  
  console.log(`Using Chrome path: ${chromePath}`);
  const browser = await puppeteer.launch({ 
    executablePath: chromePath,
    headless: true 
  });
  
  const page = await browser.newPage();

  page.on('console', msg => {
    console.log(`[BROWSER CONSOLE] ${msg.type().toUpperCase()}: ${msg.text()}`);
  });

  page.on('pageerror', err => {
    console.log(`[BROWSER ERROR] ${err.toString()}`);
  });

  console.log("Navigating to http://localhost:5173/ ...");
  try {
    await page.goto('http://localhost:5173/', { waitUntil: 'load', timeout: 5000 });
    console.log("Page loaded successfully.");
    
    // Check if openAuthModal is defined on window
    const openAuthModalDefined = await page.evaluate(() => typeof window.openAuthModal);
    console.log(`window.openAuthModal type: ${openAuthModalDefined}`);

    // Click on the Sign In button
    console.log("Clicking Sign In button...");
    await page.click('#header-signin-btn');
    
    // Wait for the modal to be visible
    await page.waitForSelector('#auth-gate:not(.hidden)', { timeout: 2000 });
    console.log("Auth gate modal opened successfully!");

    // Enter Google credentials
    console.log("Filling Google email and password...");
    await page.type('#google-email', 'test@gmail.com');
    await page.type('#google-password', 'password123');

    // Click submit
    console.log("Submitting Google Auth Form...");
    await page.click('#auth-google-form button[type="submit"]');

    // Wait for auth handshake overlay
    await page.waitForSelector('#auth-handshake-overlay:not(.hidden)', { timeout: 2000 });
    console.log("Handshake overlay displayed.");

    // Wait for authentication completion (4.5 seconds simulated TLS + some buffer)
    console.log("Waiting for auth handshake simulation completion (5 seconds)...");
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Verify if profile-box is visible
    const profileBoxHidden = await page.evaluate(() => {
      const el = document.getElementById('header-profile-box');
      return el ? el.classList.contains('hidden') : true;
    });
    console.log(`header-profile-box hidden: ${profileBoxHidden}`);

  } catch (error) {
    console.error("An error occurred during testing:", error);
  } finally {
    await browser.close();
    console.log("Browser closed.");
  }
})();
