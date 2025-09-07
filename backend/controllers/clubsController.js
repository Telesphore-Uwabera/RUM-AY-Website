// Mock data - replace with database in production
let clubs = [
  {
    id: '1',
    name: 'Pathfinders',
    description: 'Designed for youth aged 10–15 to grow in faith, service, and adventure. They develop leadership, Bible knowledge, and survival skills.',
    ageRange: '10-15',
    meetingTime: 'Saturdays 2:00 PM',
    location: 'Church Hall',
    leader: 'Pastor Rukundo Isaie',
    members: ['1', '2', '3'],
    activities: ['Bible Study', 'Community Service', 'Camping'],
    image: '/src/assets/20221227_175624.jpg',
    maxMembers: 30,
    currentMembers: 25,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '2',
    name: 'Adventurers',
    description: 'For older teens (16–21) to deepen their spiritual life and leadership. The club empowers them to face real-life challenges with faith.',
    ageRange: '16-21',
    meetingTime: 'Sundays 3:00 PM',
    location: 'Youth Center',
    leader: 'Youth Leader',
    members: ['4', '5', '6'],
    activities: ['Leadership Training', 'Mentorship', 'Outreach'],
    image: '/src/assets/20221227_175934.jpg',
    maxMembers: 25,
    currentMembers: 20,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: '3',
    name: 'Master Guides',
    description: 'A leadership and mentorship program for experienced youth and young adults. It prepares them to serve, train, and disciple others in all clubs.',
    ageRange: '18-25',
    meetingTime: 'Fridays 6:00 PM',
    location: 'Leadership Room',
    leader: 'Senior Leader',
    members: ['7', '8'],
    activities: ['Leadership Development', 'Training Others', 'Advanced Skills'],
    image: '/src/assets/20221230_123722.jpg',
    maxMembers: 20,
    currentMembers: 15,
    status: 'active',
    createdAt: '2024-01-01T00:00:00.000Z'
  }
];

// Mock members data
let members = [
  { id: '1', name: 'John Doe', age: 14, club: '1', joinDate: '2024-01-01' },
  { id: '2', name: 'Jane Smith', age: 13, club: '1', joinDate: '2024-01-01' },
  { id: '3', name: 'Mike Johnson', age: 15, club: '1', joinDate: '2024-01-01' },
  { id: '4', name: 'Sarah Wilson', age: 17, club: '2', joinDate: '2024-01-01' },
  { id: '5', name: 'David Brown', age: 18, club: '2', joinDate: '2024-01-01' },
  { id: '6', name: 'Lisa Davis', age: 19, club: '2', joinDate: '2024-01-01' },
  { id: '7', name: 'Tom Miller', age: 22, club: '3', joinDate: '2024-01-01' },
  { id: '8', name: 'Amy Garcia', age: 24, club: '3', joinDate: '2024-01-01' }
];

// Get all clubs
export const getAllClubs = async (req, res) => {
  try {
    res.json({
      success: true,
      data: clubs,
      message: 'Clubs retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve clubs',
      code: 'CLUBS_FETCH_ERROR'
    });
  }
};

// Get club by ID
export const getClubById = async (req, res) => {
  try {
    const { id } = req.params;
    const club = clubs.find(c => c.id === id);

    if (!club) {
      return res.status(404).json({
        success: false,
        error: 'Club not found',
        code: 'CLUB_NOT_FOUND'
      });
    }

    res.json({
      success: true,
      data: club,
      message: 'Club retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve club',
      code: 'CLUB_FETCH_ERROR'
    });
  }
};

// Create new club (Admin only)
export const createClub = async (req, res) => {
  try {
    const { name, description, ageRange, meetingTime, location, leader, maxMembers } = req.body;

    // Check if club already exists
    if (clubs.find(c => c.name === name)) {
      return res.status(400).json({
        success: false,
        error: 'Club with this name already exists',
        code: 'CLUB_ALREADY_EXISTS'
      });
    }

    const newClub = {
      id: Date.now().toString(),
      name,
      description,
      ageRange,
      meetingTime,
      location,
      leader,
      members: [],
      activities: [],
      image: '/src/assets/default-club.jpg',
      maxMembers: maxMembers || 30,
      currentMembers: 0,
      status: 'active',
      createdAt: new Date().toISOString()
    };

    clubs.push(newClub);

    res.status(201).json({
      success: true,
      data: newClub,
      message: 'Club created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create club',
      code: 'CLUB_CREATE_ERROR'
    });
  }
};

// Update club (Admin only)
export const updateClub = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const clubIndex = clubs.findIndex(c => c.id === id);
    if (clubIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Club not found',
        code: 'CLUB_NOT_FOUND'
      });
    }

    clubs[clubIndex] = { ...clubs[clubIndex], ...updateData, updatedAt: new Date().toISOString() };

    res.json({
      success: true,
      data: clubs[clubIndex],
      message: 'Club updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update club',
      code: 'CLUB_UPDATE_ERROR'
    });
  }
};

// Delete club (Admin only)
export const deleteClub = async (req, res) => {
  try {
    const { id } = req.params;
    const clubIndex = clubs.findIndex(c => c.id === id);

    if (clubIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Club not found',
        code: 'CLUB_NOT_FOUND'
      });
    }

    // Check if club has members
    if (clubs[clubIndex].members.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'Cannot delete club with active members',
        code: 'CLUB_HAS_MEMBERS'
      });
    }

    clubs.splice(clubIndex, 1);

    res.json({
      success: true,
      message: 'Club deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete club',
      code: 'CLUB_DELETE_ERROR'
    });
  }
};

// Get club members
export const getClubMembers = async (req, res) => {
  try {
    const { id } = req.params;
    const club = clubs.find(c => c.id === id);

    if (!club) {
      return res.status(404).json({
        success: false,
        error: 'Club not found',
        code: 'CLUB_NOT_FOUND'
      });
    }

    const clubMembers = members.filter(member => club.members.includes(member.id));

    res.json({
      success: true,
      data: {
        club: {
          id: club.id,
          name: club.name,
          currentMembers: club.currentMembers,
          maxMembers: club.maxMembers
        },
        members: clubMembers
      },
      message: 'Club members retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve club members',
      code: 'MEMBERS_FETCH_ERROR'
    });
  }
};

// Add member to club (Admin only)
export const addMemberToClub = async (req, res) => {
  try {
    const { id } = req.params;
    const { memberId } = req.body;

    const club = clubs.find(c => c.id === id);
    if (!club) {
      return res.status(404).json({
        success: false,
        error: 'Club not found',
        code: 'CLUB_NOT_FOUND'
      });
    }

    // Check if member exists
    const member = members.find(m => m.id === memberId);
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Member not found',
        code: 'MEMBER_NOT_FOUND'
      });
    }

    // Check if member is already in the club
    if (club.members.includes(memberId)) {
      return res.status(400).json({
        success: false,
        error: 'Member is already in this club',
        code: 'MEMBER_ALREADY_IN_CLUB'
      });
    }

    // Check if club is full
    if (club.currentMembers >= club.maxMembers) {
      return res.status(400).json({
        success: false,
        error: 'Club is at maximum capacity',
        code: 'CLUB_FULL'
      });
    }

    // Add member to club
    club.members.push(memberId);
    club.currentMembers += 1;

    // Update member's club
    member.club = id;

    res.json({
      success: true,
      data: {
        club,
        member
      },
      message: 'Member added to club successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to add member to club',
      code: 'MEMBER_ADD_ERROR'
    });
  }
};

// Remove member from club (Admin only)
export const removeMemberFromClub = async (req, res) => {
  try {
    const { id, memberId } = req.params;

    const club = clubs.find(c => c.id === id);
    if (!club) {
      return res.status(404).json({
        success: false,
        error: 'Club not found',
        code: 'CLUB_NOT_FOUND'
      });
    }

    // Check if member is in the club
    if (!club.members.includes(memberId)) {
      return res.status(400).json({
        success: false,
        error: 'Member is not in this club',
        code: 'MEMBER_NOT_IN_CLUB'
      });
    }

    // Remove member from club
    club.members = club.members.filter(m => m !== memberId);
    club.currentMembers -= 1;

    // Update member's club
    const member = members.find(m => m.id === memberId);
    if (member) {
      member.club = null;
    }

    res.json({
      success: true,
      data: {
        club,
        member
      },
      message: 'Member removed from club successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to remove member from club',
      code: 'MEMBER_REMOVE_ERROR'
    });
  }
};

// Get club activities
export const getClubActivities = async (req, res) => {
  try {
    const { id } = req.params;
    const club = clubs.find(c => c.id === id);

    if (!club) {
      return res.status(404).json({
        success: false,
        error: 'Club not found',
        code: 'CLUB_NOT_FOUND'
      });
    }

    res.json({
      success: true,
      data: {
        clubId: club.id,
        clubName: club.name,
        activities: club.activities
      },
      message: 'Club activities retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve club activities',
      code: 'ACTIVITIES_FETCH_ERROR'
    });
  }
};
