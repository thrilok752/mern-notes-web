import express from 'express';
import { createnotes, deletenotes, getallnotes, getnotebyid, updatenotes } from '../controllers/Notescontroller.js';
const router = express.Router();

router.get('/',getallnotes);
router.get('/:id',getnotebyid);
router.post('/create',createnotes);
router.put('/:id',updatenotes);
router.delete('/:id',deletenotes);

export default router