import helmet from 'helmet'

export default helmet({
    contentSecurityPolicy:{
        directives:{
            defaultSrc:["'self'"],
            scriptSrc: ["'self'", 'https://trusted.cdn.com']
        }
    },
    frameguard: {action:'deny'}
})