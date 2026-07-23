import { Certification } from '../models/Certification.js';

export const getCertifications = async (req, res) => {
  try {
    const data = await Certification.find().sort({ priorityOrder: -1, createdAt: -1 });
    res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCertification = async (req, res) => {
  try {
    const data = await Certification.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateCertification = async (req, res) => {
  try {
    const data = await Certification.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: 'Not found' });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteCertification = async (req, res) => {
  try {
    const data = await Certification.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Not found' });
    res.status(200).json({ success: true, message: 'Removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
