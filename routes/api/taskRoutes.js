import { Router } from 'express';
import Task from '../../models/Task.js';
import Project from '../../models/Project.js';
import { authMiddleware } from '../../utils/auth.js';

const router = Router();

