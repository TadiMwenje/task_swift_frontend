Add an analytics endpoint to the backend to return tasks per branch.

Example controller (TypeScript):

// src/controllers/analytics.controller.ts
import { Request, Response } from 'express';
import { query } from '../config/database.config';

export class AnalyticsController {
  async branchesPerformance(req: Request, res: Response) {
    try {
      const result = await query(`
        SELECT b.name as branch, COUNT(t.id) as tasks
        FROM branches b
        LEFT JOIN tasks t ON t.branch_id = b.id
        GROUP BY b.name
        ORDER BY b.name
      `);

      return res.json(result.rows);
    } catch (err) {
      console.error('Analytics error:', err);
      return res.status(500).json({ error: 'Failed to fetch analytics' });
    }
  }
}

Then add a route:

// src/routes/analytics.routes.ts
import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';

const router = Router();
const analyticsController = new AnalyticsController();

router.get('/branches/performance', (req, res) => analyticsController.branchesPerformance(req, res));

export { router as analyticsRouter };

And mount it in your server (e.g., `app.use('/api/analytics', analyticsRouter);`).

This endpoint will return JSON like: [{ branch: 'Masasa', tasks: 12 }, ...].
