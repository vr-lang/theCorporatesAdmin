import { Submission } from '../models/Submission.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createSubmission = asyncHandler(async (req, res) => {
  const { name, contact, subject, message } = req.body;
  const created = await Submission.create({
    name,
    contact,
    subject,
    message,
  });
  res.status(201).json({ success: true, data: created });
});

export const listSubmissions = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.unread === 'true') {
    filter.read = false;
  }
  const submissions = await Submission.find(filter).sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: submissions });
});

export const markSubmissionRead = asyncHandler(async (req, res) => {
  const readValue = req.body?.read !== undefined ? Boolean(req.body.read) : true;
  const updated = await Submission.findByIdAndUpdate(
    req.params.id,
    { $set: { read: readValue } },
    { new: true },
  ).lean();

  if (!updated) {
    throw new AppError('Submission not found.', 404);
  }

  res.json({ success: true, data: updated });
});

export const deleteSubmission = asyncHandler(async (req, res) => {
  const deleted = await Submission.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new AppError('Submission not found.', 404);
  }
  res.json({ success: true, data: { deletedId: deleted._id } });
});
