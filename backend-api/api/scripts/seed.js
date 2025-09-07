require('dotenv').config();
const mongoose = require('mongoose');
const Feed = require('../models/Feeds.model');

async function run() {
    await mongoose.connect(process.env.MONGO_URI);
    await Feed.deleteMany({});
    await Feed.insertMany([
        {
            name: 'Hacker News',
            url: 'https://hnrss.org/frontpage',
            category: 'tech',
            type: 'rss'
        },
        {
            name: 'BBC World',
            url: 'http://feeds.bbci.co.uk/news/world/rss.xml',
            category: 'general',
            type: 'rss'
        },
        {
            name: 'The Verge',
            url: 'https://www.theverge.com/rss/index.xml',
            category: 'tech',
            type: 'rss'
        },
        {
            name: 'NYTimes World',
            url: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml',
            category: 'general',
            type: 'rss'
        },
        {
            name: 'Ars Technica',
            url: 'http://feeds.arstechnica.com/arstechnica/index',
            category: 'tech',
            type: 'rss'
        },
        {
            name: 'Reddit – r/technology',
            url: 'https://www.reddit.com/r/technology/.rss',
            category: 'community',
            type: 'rss'
        },
        {
            name: 'CNN Top Stories',
            url: 'http://rss.cnn.com/rss/edition.rss',
            category: 'general',
            type: 'rss'
        },
        {
            name: 'Wired',
            url: 'https://www.wired.com/feed/rss',
            category: 'tech',
            type: 'rss'
        }
    ]);

    console.log('Seeded feeds');
    process.exit();
}
run();
