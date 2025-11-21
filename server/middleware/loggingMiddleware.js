const loggingMiddleware = (req, res, next) => {
    const start = Date.now();

    const originalSend = res.send;
    const originalJson = res.json;

    let responseBody;

    res.send = function (body) {
        responseBody = body;
        return originalSend.call(this, body);
    };

    res.json = function (body) {
        responseBody = body;
        return originalJson.call(this, body);
    };

    res.on('finish', () => {
        const duration = Date.now() - start;

        let safeBody;
        if (Array.isArray(responseBody)) {
            safeBody = [...responseBody];
        } else if (responseBody && typeof responseBody === "object") {
            safeBody = { ...responseBody };
        } else {
            safeBody = responseBody;
        }

        if (safeBody && safeBody.password) {
            delete safeBody.password;
        }

        const logBody = {
            timestamp: new Date(),
            duration,
            method: req.method,
            statusCode: res.statusCode,
            url: req.url,
            ipAddress: req.ip,
            user: {
                id: req.user?._id || 'UNKNOWN',
                phoneNumber: req.user?.phone
            },
            userAgent: req.get('User-Agent'),
            responseBody: safeBody,
            requestBody: req.body
        };

        if (res.statusCode >= 500) {
            console.log('SERVER ERROR', logBody);
        } else if (res.statusCode >= 400) {
            console.log('CLIENT ERROR', logBody);
        } else {
            console.log('SUCCESS', logBody);
        }
    });

    next();
};

module.exports = loggingMiddleware;
