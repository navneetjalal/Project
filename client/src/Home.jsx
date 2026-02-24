import PageLayout from "./children/modules/layout/PageLayout";
import SwipeProfiles from "./children/modules/functional/Swipe/SwipeProfiles";
import ActionButtons from "./children/modules/functional/Swipe/ActionButtons";
import PublicProfile from "./children/PublicProfile";

export default function Home() {
  return (
    // Delete the line below and import PageLayout and SwipeProfiles components to build the home page
    <PageLayout>
      <SwipeProfiles
      ActionButtons={ActionButtons}/>
      <PublicProfile/>
    </PageLayout>  
  )
}
