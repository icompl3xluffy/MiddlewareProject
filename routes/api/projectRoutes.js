import { Router } from 'express';
import Project from '../../models/Project.js';
import Task from '../../models/Task.js';
import { authMiddleware } from '../../utils/auth.js';

const router = Router();
router.use(authMiddleware); 

//Post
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


//GET
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user._id });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    if (project.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'Not your project!' });
    }
    res.json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT/ updating projects by ID
router.put('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    if (project.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'Not your project!' });
    }
    if (req.body.name !== undefined) project.name = req.body.name;
    if (req.body.description !== undefined) project.description = req.body.description;
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// deleting projects by Id
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    if (project.user.toString() !== req.user._id) {
      return res.status(403).json({ message: 'Not your project!' });
    }
    await Task.deleteMany({ project: project._id }); // clean up its tasks too
    await project.deleteOne();
    res.json({ message: 'Project deleted.' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;