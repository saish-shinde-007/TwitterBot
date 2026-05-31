import puppeteer from 'puppeteer';

// Replace these with your Twitter credentials
const USERNAME = "sanyogitaholkar@gmail.com";
const PASSWORD = "shinde09";
const phrase = 'sanyoh5407'

// Replace this with the URL of the first tweet in the thread
const THREAD_URL = "https://twitter.com/Neutrononsolana/status/1785794603045552603";

// Replace this with the text you want to reply with
const REPLY_TEXT = "Minimum 100x gain token.\n" +
    "https://x.com/LamacoinLama/status/1784983748532117571";

(async () => {
    const browser = await puppeteer.launch({ headless: false }); // Change to true for headless mode
    const page = await browser.newPage();

    // Log in to Twitter
    await page.goto("https://twitter.com/login", { waitUntil: "networkidle0" });
    await page.waitForSelector('input[name="text"]'); // Wait for the login form to appear
    await page.type('input[name="text"]', USERNAME);
    await page.keyboard.press("Enter");
    await new Promise(resolve => setTimeout(resolve, 10000));

    await page.goto(THREAD_URL);
    await new Promise(resolve => setTimeout(resolve, 15000));
    await page.waitForSelector('div[data-testid="reply"]');
    const tweets = await page.$$('div[data-testid="reply"]');
    // Reply to each tweet in the thread
    for (const tweet of tweets) {
        await tweet.click('div[data-testid="reply"]');
        await new Promise(resolve => setTimeout(resolve, 3000));
        await page.type('div[data-testid="tweetTextarea_0"]', REPLY_TEXT);
        await new Promise(resolve => setTimeout(resolve, 5000));  // Wait for the reply to be sent
    }
})();
