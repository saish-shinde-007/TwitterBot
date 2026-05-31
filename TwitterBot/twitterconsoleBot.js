// Function to simulate typing animation
async function typeReplyAndSend() {
    const replyElement = document.evaluate("//button[contains(text(),'Replying to')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (replyElement) {
        replyElement.click();
    }
    await new Promise(resolve => setTimeout(resolve, 1000));

    const checkbox = document.querySelector('input[type="checkbox"]:checked:not(:disabled)');
    if (checkbox) {
        checkbox.click();
    }
    await new Promise(resolve => setTimeout(resolve, 1000));

    const doneElement = document.evaluate('//*[text()="Done"]', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (doneElement) {
        doneElement.click();
    }
    await new Promise(resolve => setTimeout(resolve, 1000));

    const reply = document.querySelector('button[data-testid="tweetButton"]');
    if (reply) {
        reply.click();
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
    const close = document.querySelector('button[data-testid="app-bar-close"]');
    if (close) {
        close.click();
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
    const confirmation = document.querySelector('div[data-testid="confirmationSheetDialog"]');
    if (confirmation) {
        const discard = document.querySelector('button[data-testid="confirmationSheetCancel"]');
        if (discard) {
            discard.click();
        }
    }
}

// Function to automate the reply process for a single tweet
async function replyToTweet(tweetElement) {
    // Click on the reply button of the tweet
    tweetElement.click();
    // Wait for the reply text area to be visible
    await new Promise(resolve => setTimeout(resolve, 2000));
    await typeReplyAndSend();
}

// Function to automate the reply process for all tweets in the thread
async function replyToThread() {
    // Get all tweet elements in the thread
    const tweetElements = Array.from(document.querySelectorAll('button[data-testid="reply"]')).slice(1);
    var i = 1
    const batchSize = tweetElements.length;
    // Iterate through each tweet and reply
    for (const tweetElement of tweetElements) {
        await replyToTweet(tweetElement);
        console.log(i + ' of ' + batchSize);
        i++;
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
}

await replyToThread();