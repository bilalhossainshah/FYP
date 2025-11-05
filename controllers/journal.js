const Journal = require('../models/journal'); 

const JournalController = {
  // Add a new journal
  async addJournal(req, res) {
    try {
    const user=req.user;
    
      console.log("Request is :", req.user);
     
      const { journal_name, Scope, SJR, Relevance } = req.body;

      // Validate input
      if (!journal_name || !Scope || !SJR || !user.id) {
        return res.status(400).json({ message: 'Title, Publisher, ISSN, and UserId are required.' });
      }

      // Create a new journal
      const newJournal = await Journal.create({
        journal_name,
        Scope,
        SJR,
        Relevance,
        userId:user.id,
      });

      res.status(201).json({
        success:true,
        message: 'Journal added successfully.',
        journal: newJournal,
      });
    } catch (error) {
      console.error('Error adding journal:', error);
      res.status(500).json({ message: 'Failed to add journal.', error: error.message });
    }
  },

  // Remove a journal
  async removeJournal(req, res) {
    try {
      const { id } =req.query;
      const user=req.user;
      console.log("ID: ", id)
      // Find the journal by ID
      const journal = await Journal.findByPk(id);
      
      if (!journal) {
        return res.status(404).json({success:false, message: 'Journal not found.' });
    }
    if(journal.userId!==user.id){
          return res.status(401).json({success:false, message: 'You are not authorized to delete this journal' });
      }
      // Delete the journal
      await journal.destroy();

      res.status(200).json({success:true, message: 'Journal removed successfully.' });
    } catch (error) {
      console.error('Error removing journal:', error);
      res.status(500).json({ message: 'Failed to remove journal.', error: error.message });
    }
  },
  async getJournals(req, res) {
    try {
      // Assuming userId is available in req.user (after authentication)
      const userId = req.user.id;
  
      // Fetch all journals for the authenticated user
      const journals = await Journal.findAll({
        where: {
          userId: userId,  // Filter by userId
        },
      });
  
      // If no journals found
      if (journals.length === 0) {
        return res.status(404).json({ message: 'No journals found for this user.' });
      }
  
      res.status(200).json({
        success:true,
        message: 'Journals retrieved successfully.',
        data: journals,
      });
    } catch (error) {
      console.error('Error fetching journals:', error);
      res.status(500).json({ message: 'Failed to fetch journals.', error: error.message });
    }
  }
  
};

module.exports = JournalController;
