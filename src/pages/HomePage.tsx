import WelcomeCard from '../components/WelcomeCard';
import ChatWithAI from '../components/ChatWithAI';
import CommunityFeed from '../components/CommunityFeed';

export default function HomePage() {
  return (
    <div className="space-y-6">
      <WelcomeCard />
      <ChatWithAI />
      <CommunityFeed />
    </div>
  );
}
