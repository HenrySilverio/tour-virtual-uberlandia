import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { Calendar, Building, Users, Landmark } from 'lucide-react';
import { TimelineEvent } from '@/types';

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'foundation':
        return Users;
      case 'culture':
        return Calendar;
      case 'architecture':
        return Building;
      case 'development':
        return Landmark;
      default:
        return Calendar;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'foundation':
        return '#3B82F6'; // blue-500
      case 'culture':
        return '#10B981'; // emerald-500
      case 'architecture':
        return '#8B5CF6'; // violet-500
      case 'development':
        return '#F59E0B'; // amber-500
      default:
        return '#6B7280'; // gray-500
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'foundation':
        return 'Fundação';
      case 'culture':
        return 'Cultura';
      case 'architecture':
        return 'Arquitetura';
      case 'development':
        return 'Desenvolvimento';
      default:
        return 'Evento';
    }
  };

  return (
    <div className="timeline-container">
      <style jsx global>{`
        .vertical-timeline::before {
          background: #374151 !important;
        }
        
        .vertical-timeline-element-content {
          background: #1F2937 !important;
          color: #F9FAFB !important;
          border: 1px solid #374151 !important;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3) !important;
        }
        
        .vertical-timeline-element-content-arrow {
          border-right: 7px solid #1F2937 !important;
        }
        
        .vertical-timeline-element-date {
          color: #9CA3AF !important;
          font-weight: 600 !important;
        }
        
        .vertical-timeline-element-title {
          color: #F9FAFB !important;
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          margin-bottom: 0.5rem !important;
        }
        
        .vertical-timeline-element-subtitle {
          color: #60A5FA !important;
          font-size: 0.875rem !important;
          font-weight: 600 !important;
          margin-bottom: 1rem !important;
        }
        
        .vertical-timeline-element p {
          color: #D1D5DB !important;
          line-height: 1.6 !important;
          margin: 0 !important;
        }
        
        @media (max-width: 1169px) {
          .vertical-timeline-element-date {
            color: #9CA3AF !important;
          }
        }
      `}</style>
      
      <VerticalTimeline>
        {events.map((event) => {
          const IconComponent = getCategoryIcon(event.category);
          return (
            <VerticalTimelineElement
              key={event.id}
              className="vertical-timeline-element--work"
              contentStyle={{
                background: '#1F2937',
                color: '#F9FAFB',
                border: '1px solid #374151',
              }}
              contentArrowStyle={{ borderRight: '7px solid #1F2937' }}
              date={event.year.toString()}
              iconStyle={{
                background: getCategoryColor(event.category),
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              icon={<IconComponent className="w-6 h-6" />}
            >
              <h3 className="vertical-timeline-element-title">{event.title}</h3>
              <h4 className="vertical-timeline-element-subtitle">
                {getCategoryName(event.category)}
              </h4>
              <p>{event.description}</p>
            </VerticalTimelineElement>
          );
        })}
      </VerticalTimeline>
    </div>
  );
};

export default Timeline;

