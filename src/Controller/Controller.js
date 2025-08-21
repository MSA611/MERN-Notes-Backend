import NoteModel from "../Model/Note.js";

export async function getAllNotes(_, res) {
  try {
    const note = await NoteModel.find().sort({ createdAt: -1 });
    res.status(200).json(note);
  } catch (e) {
    console.error("error is : ", e);
    res.status(500).json({ message: "There Is In getAllNotes Internal" });
  }
}
export async function createNotes(req, res) {
  try {
    const { title, content } = req.body;
    const newNotes = new NoteModel({ title: title, content: content });
    await newNotes.save();
    res.status(201).json({ message: "created" });
  } catch (error) {
    console.error("error : ", error);
    res.status(500).json({ message: "failure in createNotes internal" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const UpdatedNote = await NoteModel.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      { new: true },
    );
    if (!UpdatedNote) return res.status(404).json({ message: "Not Found " });
    res.status(200).json({ UpdatedNote });
  } catch (error) {
    console.error("error in : ", error);
    res.status(500).json({ message: "failure in updateNote internal" });
  }
}
export async function getSpecificNote(req, res) {
  try {
    const SpecificNote = await NoteModel.findById(req.params.id);
    if (!SpecificNote) return res.status(404).json({ message: "not found " });
    res.status(200).json({ SpecificNote });
  } catch (error) {
    console.error("error is : ", error);
    res.status(500).json({ message: "There is Failure In getSpecificNote" });
  }
}
export async function deleteNotes(req, res) {
  try {
    const { title, content } = req.body;
    const DeletedNote = await NoteModel.findByIdAndDelete(req.params.id, {
      title,
      content,
    });
    if (!DeletedNote) res.status(404).json({ message: "Note Not Found " });
    res.status(200).json({ DeletedNote });
  } catch (error) {
    console.error("error is : ", error);
    res.status(500).json({ message: "failure in deleteNotes internal" });
  }
}
