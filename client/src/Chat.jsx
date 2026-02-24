import PageLayout from "./children/modules/layout/PageLayout";
import ViewAllMatches from "./children/modules/functional/Matches/ViewAllMatches";
import MatchCard from "./children/modules/functional/Matches/MatchCard";
import MessageBubble from "./children/modules/functional/Matches/MessageBubble";
import ChatHeader from "./children/modules/functional/Matches/ChatHeader";
import ChatPage from "./children/modules/functional/Matches/ChatPage";
import MessageInput from "./children/modules/functional/Matches/MessageInput";
import NewMatchesCard from "./children/modules/functional/Matches/NewMatchesCard";
import MessageListItem from "./children/modules/functional/Matches/MessageListItem";

export default function Chat() {
  return (
    // Delete the line below and import PageLayout and ViewAllMatches components to build the chat page
    // <div>Build a Chat Page Component to handle the chat functionality.</div>
    <PageLayout>
      <ViewAllMatches
        MatchCard={MatchCard}
        ChatPage={ChatPage} 
        ChatHeader={ChatHeader}
        MessageBubble={MessageBubble}
        MessageInput={MessageInput} 
        Chat={Chat}
        NewMatchesCard={NewMatchesCard}
        MessageListItem={MessageListItem}
      />
      

      
      
    </PageLayout>
  )
}