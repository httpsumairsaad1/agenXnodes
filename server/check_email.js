require('dotenv').config();
const mongoose = require('mongoose');
const Workflow = require('./models/Workflow');
const nodemailer = require('nodemailer');

mongoose.connect(process.env.MONGO_URI).then(async () => {
    const wfs = await Workflow.find();
    let emailConfig = null;
    for (const wf of wfs) {
        const emailNode = wf.nodes.find(n => n.data.type === 'email');
        if (emailNode && emailNode.data.config && emailNode.data.config.user) {
            emailConfig = emailNode.data.config;
            break;
        }
    }

    if (!emailConfig) {
        console.log("No email node found in any workflow.");
        process.exit(0);
    }

    console.log("Found email config for user:", emailConfig.user);
    const cleanUser = emailConfig.user.trim().replace(/^"|"$/g, '');
    const cleanPass = emailConfig.pass ? emailConfig.pass.trim().replace(/^"|"$/g, '').replace(/\s+/g, '') : '';
    
    console.log("Attempting to connect with Nodemailer...");
    const transporter = nodemailer.createTransport({ 
        service: 'gmail', 
        auth: { user: cleanUser, pass: cleanPass },
        connectionTimeout: 10000
    });
    
    try {
        await transporter.verify();
        console.log("SUCCESS! Credentials are valid.");
    } catch (e) {
        console.log("FAILED!", e.message);
    }
    process.exit(0);
}).catch(e => {
    console.log("DB connection failed", e.message);
    process.exit(1);
});
