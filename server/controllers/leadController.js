const Lead = require('../models/Lead');
const { NotFoundError, ConflictError } = require('../config/errorHandler');

// Get all leads
exports.getLeads = async (req, res, next) => {
  try {
    const { status, source, search, limit = 20, page = 1 } = req.query;
    
    let filter = { userId: req.user.id }; // Filter by user
    
    if (status) filter.status = status;
    if (source) filter.source = source;
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    
    const leads = await Lead.find(filter)
      .populate('assignedTo', 'name email')
      .populate('notes.createdBy', 'name')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip)
      .lean();

    const total = await Lead.countDocuments(filter);

    res.json({
      status: 'success',
      data: {
        leads,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get single lead
exports.getLead = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate('assignedTo', 'name email')
      .populate('notes.createdBy', 'name');

    if (!lead) {
      throw new NotFoundError('Lead not found');
    }

    res.json({
      status: 'success',
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// Create new lead
exports.createLead = async (req, res, next) => {
  try {
    const { name, email, phone, company, source } = req.body;

    // Check if lead already exists
    const existingLead = await Lead.findOne({ email });
    if (existingLead) {
      throw new ConflictError('Lead with this email already exists');
    }

    const lead = new Lead({
      name,
      email,
      phone,
      company,
      source: source || 'website',
      userId: req.user.id
    });

    await lead.save();
    res.status(201).json({
      status: 'success',
      message: 'Lead created successfully',
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// Update lead
exports.updateLead = async (req, res, next) => {
  try {
    const { name, email, phone, company, source, status, budget, assignedTo, tags, followUpDate } = req.body;

    let lead = await Lead.findById(req.params.id);
    if (!lead) {
      throw new NotFoundError('Lead not found');
    }

    // Update fields
    if (name !== undefined) lead.name = name;
    if (email !== undefined) lead.email = email;
    if (phone !== undefined) lead.phone = phone;
    if (company !== undefined) lead.company = company;
    if (source !== undefined) lead.source = source;
    if (status !== undefined) {
      lead.status = status;
      if (status === 'converted') {
        lead.convertedAt = new Date();
      }
      if (status === 'contacted') {
        lead.lastContactedAt = new Date();
      }
    }
    if (budget !== undefined) lead.budget = budget;
    if (assignedTo !== undefined) lead.assignedTo = assignedTo;
    if (tags !== undefined) lead.tags = tags;
    if (followUpDate !== undefined) lead.followUpDate = followUpDate;

    lead.updatedAt = new Date();
    await lead.save();

    await lead.populate('assignedTo', 'name email');
    await lead.populate('notes.createdBy', 'name');

    res.json({
      status: 'success',
      message: 'Lead updated successfully',
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// Add note to lead
exports.addNote = async (req, res, next) => {
  try {
    const { content } = req.body;

    let lead = await Lead.findById(req.params.id);
    if (!lead) {
      throw new NotFoundError('Lead not found');
    }

    lead.notes.push({
      content,
      createdBy: req.user.id
    });

    await lead.save();
    await lead.populate('notes.createdBy', 'name');

    res.status(201).json({
      status: 'success',
      message: 'Note added successfully',
      data: lead
    });
  } catch (error) {
    next(error);
  }
};

// Delete lead
exports.deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      throw new NotFoundError('Lead not found');
    }

    res.json({
      status: 'success',
      message: 'Lead deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get lead statistics
exports.getStatistics = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const filter = { userId };

    const totalLeads = await Lead.countDocuments(filter);
    const newLeads = await Lead.countDocuments({ ...filter, status: 'new' });
    const contactedLeads = await Lead.countDocuments({ ...filter, status: 'contacted' });
    const convertedLeads = await Lead.countDocuments({ ...filter, status: 'converted' });
    const lostLeads = await Lead.countDocuments({ ...filter, status: 'lost' });
    const qualifiedLeads = await Lead.countDocuments({ ...filter, status: 'qualified' });

    const leadsBySource = await Lead.aggregate([
      { $match: filter },
      { $group: { _id: '$source', count: { $sum: 1 } } }
    ]);

    const totalBudget = await Lead.aggregate([
      { $match: filter },
      { $group: { _id: null, total: { $sum: '$budget' } } }
    ]);

    const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(2) : 0;

    res.json({
      status: 'success',
      data: {
        totalLeads,
        newLeads,
        contactedLeads,
        qualifiedLeads,
        convertedLeads,
        lostLeads,
        conversionRate: parseFloat(conversionRate),
        totalBudget: totalBudget[0]?.total || 0,
        leadsBySource
      }
    });
  } catch (error) {
    next(error);
  }
};
