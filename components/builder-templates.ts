export interface BuilderTemplate {
  id: string
  name: string
  description: string
  elements: any[]
}

export interface BuilderWidget {
  id: string
  name: string
  description: string
  content: any
  settings: any
  icon?: string
}

export const builderTemplates: Record<string, BuilderTemplate> = {
  hero: {
    id: 'hero',
    name: 'Hero Section',
    description: 'A full-width hero section with heading and text',
    elements: [
      {
        id: 'hero-container',
        type: 'container',
        x: 0,
        y: 0,
        width: '100%',
        height: 400,
        content: {
          backgroundColor: '#f8fafc',
          padding: '60px 20px',
          textAlign: 'center'
        },
        settings: {
          margin: { top: '0', right: '0', bottom: '0', left: '0' },
          padding: { top: '0', right: '0', bottom: '0', left: '0' },
          backgroundColor: '#f8fafc',
          border: { width: '0px', style: 'none', color: '#000000', radius: '0px' }
        }
      },
      {
        id: 'hero-heading',
        type: 'heading',
        x: 'auto',
        y: 80,
        width: 600,
        height: 80,
        content: {
          text: 'Welcome to Our Amazing Website',
          level: 1
        },
        settings: {
          margin: { top: '0', right: 'auto', bottom: '20px', left: 'auto' },
          padding: { top: '0', right: '0', bottom: '0', left: '0' },
          backgroundColor: 'transparent',
          border: { width: '0px', style: 'none', color: '#000000', radius: '0px' }
        }
      },
      {
        id: 'hero-text',
        type: 'text',
        x: 'auto',
        y: 180,
        width: 500,
        height: 100,
        content: {
          text: 'We create amazing digital experiences that help businesses grow and succeed in the modern world.'
        },
        settings: {
          margin: { top: '0', right: 'auto', bottom: '30px', left: 'auto' },
          padding: { top: '0', right: '0', bottom: '0', left: '0' },
          backgroundColor: 'transparent',
          border: { width: '0px', style: 'none', color: '#000000', radius: '0px' }
        }
      },
      {
        id: 'hero-button',
        type: 'button',
        x: 'auto',
        y: 300,
        width: 200,
        height: 50,
        content: {
          text: 'Get Started',
          link: '#',
          variant: 'primary'
        },
        settings: {
          margin: { top: '0', right: 'auto', bottom: '0', left: 'auto' },
          padding: { top: '0', right: '0', bottom: '0', left: '0' },
          backgroundColor: 'transparent',
          border: { width: '0px', style: 'none', color: '#000000', radius: '0px' }
        }
      }
    ]
  },
  
  features: {
    id: 'features',
    name: 'Features Grid',
    description: 'A grid layout for showcasing features',
    elements: [
      {
        id: 'features-container',
        type: 'container',
        x: 0,
        y: 0,
        width: '100%',
        height: 500,
        content: {
          backgroundColor: '#ffffff',
          padding: '60px 20px'
        },
        settings: {
          margin: { top: '0', right: '0', bottom: '0', left: '0' },
          padding: { top: '0', right: '0', bottom: '0', left: '0' },
          backgroundColor: '#ffffff',
          border: { width: '0px', style: 'none', color: '#000000', radius: '0px' }
        }
      },
      {
        id: 'features-heading',
        type: 'heading',
        x: 'auto',
        y: 80,
        width: 400,
        height: 60,
        content: {
          text: 'Our Features',
          level: 2
        },
        settings: {
          margin: { top: '0', right: 'auto', bottom: '40px', left: 'auto' },
          padding: { top: '0', right: '0', bottom: '0', left: '0' },
          backgroundColor: 'transparent',
          border: { width: '0px', style: 'none', color: '#000000', radius: '0px' }
        }
      },
      {
        id: 'features-grid',
        type: 'grid',
        x: 'auto',
        y: 160,
        width: 800,
        height: 300,
        content: {
          columns: 3,
          gap: '30px'
        },
        settings: {
          margin: { top: '0', right: 'auto', bottom: '0', left: 'auto' },
          padding: { top: '0', right: '0', bottom: '0', left: '0' },
          backgroundColor: 'transparent',
          border: { width: '0px', style: 'none', color: '#000000', radius: '0px' }
        }
      }
    ]
  }
}

export const availableWidgets: Record<string, BuilderWidget> = {
  'recent-posts': {
    id: 'recent-posts',
    name: 'Recent Posts',
    description: 'Display recent blog posts',
    icon: '📝',
    content: {
      title: 'Recent Posts',
      postCount: 5,
      showDate: true,
      showExcerpt: true
    },
    settings: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      titleColor: '#1f2937',
      textColor: '#6b7280'
    }
  },
  
  'search-bar': {
    id: 'search-bar',
    name: 'Search Bar',
    description: 'Add search functionality',
    icon: '🔍',
    content: {
      placeholder: 'Search...',
      buttonText: 'Search'
    },
    settings: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      inputBackground: '#f9fafb',
      buttonColor: '#3b82f6'
    }
  },
  
  'calendar': {
    id: 'calendar',
    name: 'Calendar Widget',
    description: 'Show calendar widget',
    icon: '📅',
    content: {
      title: 'Calendar',
      showMonth: true,
      showEvents: true
    },
    settings: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      headerColor: '#1f2937',
      dayColor: '#6b7280'
    }
  },
  
  'user-profile': {
    id: 'user-profile',
    name: 'User Profile',
    description: 'User profile widget',
    icon: '👤',
    content: {
      showAvatar: true,
      showName: true,
      showBio: true,
      avatarUrl: '/placeholder-user.jpg',
      userName: 'John Doe',
      userBio: 'Web developer and designer'
    },
    settings: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      textColor: '#1f2937'
    }
  },
  
  'categories': {
    id: 'categories',
    name: 'Categories',
    description: 'Category list widget',
    icon: '🏷️',
    content: {
      title: 'Categories',
      showCount: true,
      categories: [
        { name: 'Technology', count: 15 },
        { name: 'Design', count: 8 },
        { name: 'Business', count: 12 }
      ]
    },
    settings: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      titleColor: '#1f2937',
      linkColor: '#3b82f6'
    }
  },
  
  'popular-posts': {
    id: 'popular-posts',
    name: 'Popular Posts',
    description: 'Popular posts widget',
    icon: '⭐',
    content: {
      title: 'Popular Posts',
      postCount: 5,
      showViews: true,
      showDate: true
    },
    settings: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      titleColor: '#1f2937',
      textColor: '#6b7280'
    }
  },
  
  'newsletter': {
    id: 'newsletter',
    name: 'Newsletter',
    description: 'Newsletter signup widget',
    icon: '📧',
    content: {
      title: 'Subscribe to Newsletter',
      description: 'Get the latest updates delivered to your inbox.',
      buttonText: 'Subscribe',
      placeholder: 'Enter your email'
    },
    settings: {
      backgroundColor: '#f8fafc',
      borderRadius: '8px',
      padding: '20px',
      titleColor: '#1f2937',
      textColor: '#6b7280',
      buttonColor: '#3b82f6'
    }
  },
  
  'comments': {
    id: 'comments',
    name: 'Recent Comments',
    description: 'Recent comments widget',
    icon: '💬',
    content: {
      title: 'Recent Comments',
      commentCount: 5,
      showAvatar: true,
      showDate: true
    },
    settings: {
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      padding: '20px',
      titleColor: '#1f2937',
      textColor: '#6b7280'
    }
  }
}