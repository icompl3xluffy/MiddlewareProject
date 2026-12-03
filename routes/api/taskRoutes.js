import { Router } from 'express';
import Task from '../../models/Task.js';
import Project from '../../models/Project.js';
import { authMiddleware } from '../../utils/auth.js';

const router = Router();
router.use(authMiddleware); 

async function getOwnedProject(projectId, userId, res) {
  const project = await Project.findById(projectId);
  if (!project) {
    res.status(404).json({ message: 'Project not found.' });
    return null;
  }
  if (project.user.toString() !== userId) {
    res.status(403).json({ message: 'Not your project!' });
    return null;
  }
  return project;
}

//Post 
router.post('/projects/:projectId/tasks', async (req, res) => {
  try {
    const project = await getOwnedProject(req.params.projectId, req.user._id, res);
    if (!project) return;

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      project: project._id,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET 
router.get('/projects/:projectId/tasks', async (req, res) => {
  try {
    const project = await getOwnedProject(req.params.projectId, req.user._id, res);
    if (!project) return;

    const tasks = await Task.find({ project: project._id });
    res.json(tasks);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT/ updating projects by ID
router.put('/tasks/:taskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: 'Task not found.' });

    const project = await getOwnedProject(task.project, req.user._id, res);
    if (!project) return;

    if (req.body.title !== undefined) task.title = req.body.title;
    if (req.body.description !== undefined) task.description = req.body.description;
    if (req.body.status !== undefined) task.status = req.body.status;
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// deleting projects by Id
router.delete('/tasks/:taskId', async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: 'Task not found.' });

    const project = await getOwnedProject(task.project, req.user._id, res);
    if (!project) return;

    await task.deleteOne();
    res.json({ message: 'Task deleted.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;