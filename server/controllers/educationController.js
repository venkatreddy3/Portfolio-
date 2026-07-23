import { Education } from '../models/Education.js';

export const getEducations = async (req, res) => {
  try {
    const data = await Education.find().sort({ priorityOrder: -1, createdAt: -1 });
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createEducation = async (req, res) => {
  try {
    const data = await Education.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateEducation = async (req, res) => {
  try {
    const data = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: 'Not found' });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteEducation = async (req, res) => {
  try {
    const data = await Education.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Not found' });
    res.status(200).json({ success: true, message: 'Removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
