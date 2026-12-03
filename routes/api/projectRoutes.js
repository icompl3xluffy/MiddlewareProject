import { Router } from 'express';
import Project from '../../models/Project.js';
import Task from '../../models/Task.js';
import { authMiddleware } from '../../utils/auth.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const project = await Project.create({
      name: req.body.name,
      description: req.body.description,
      user: req.user._id,
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});