import { rateLimit } from 'express-rate-limit'

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, 
	limit: 100, 
	standardHeaders: 'draft-8', 
	legacyHeaders: false,
	message: {
		status:429,
		error: 'Слишком много запросов. Попробуйте позже.'
		
	} 
	
})


app.use(limiter)
export default limiter