import Note from "../model/Note.js";
export async function getallnotes(req, res) {
    try {
        const Notes = await Note.find().sort({createdAt: -1});
        res.status(200).json(Notes);
        console.log('fecthed successfully')
    } catch (error) {
        console.error('errror occured to fetchall', error)
        res.status(500).json({ 'msg': 'internal error' })

    }
};

export async function getnotebyid(req, res) {
    try {
        const id = req.params.id
        const note = await Note.findById(id)
        if (!note) return res.status(404).json({ 'msg': 'id not found' })
        res.status(200).json(note)
    } catch (error) {
        console.error('errror occured to fetch the note', error)
        res.status(500).json({ 'msg': 'internal error' })

    }
};

export async function createnotes(req, res) {

    try {
        const { title, content } = req.body;
        const newnote = new Note({ title, content });
        await newnote.save();
        res.status(201).json({ 'msg': 'notes posted successfully' });
    } catch (error) {
        console.error('errror occured to post', error)
        res.status(500).json({ 'msg': 'internal error' })
    }

};

export async function updatenotes(req, res) {
    try {
        const { title, content } = req.body;
        const updatenotes = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true });
        if (!updatenotes) return res.status(404).json({ 'msg': 'notes not find' })
        res.status(200).json({ 'msg': 'notes updated successfully' });
    } catch (error) {
        console.error('errror occured to update', error)
        res.status(500).json({ 'msg': 'internal error' })
    }
};

export async function deletenotes(req, res) {
    try {
        const deletenote = await Note.findByIdAndDelete(req.params.id)
        if (!deletenote) return res.status(404).json({ 'msg': 'notes not find' })
        res.status(200).json({ 'msg': 'notes deleted successfully' });
    } catch (error) {
        console.error('errror occured to delete', error)
        res.status(500).json({ 'msg': 'internal error' })
    }
};