import { Visitor } from '../models/Visitor.js';

export const trackVisitor = async (req, res) => {
  try {
    const { path, referrer } = req.body;
    const visitor = await Visitor.create({
      path: path || '/',
      referrer: referrer || '',
      userAgent: req.headers['user-agent'] || '',
      ipAddress: req.ip || '',
    });
    res.status(201).json({ success: true, data: visitor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getStats = async (req, res) => {
  try {
    const totalViews = await Visitor.countDocuments();
    res.status(200).json({ success: true, data: { totalViews } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
