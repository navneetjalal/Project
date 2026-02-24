import PageLayout from "./children/modules/layout/PageLayout";
import ProfileCard from "./children/modules/functional/Explore/ProfileCard";
import ViewAllProfiles from "./children/modules/functional/Explore/ViewAllProfiles";
export default function Explore() {
  return (
        <PageLayout>
        
          <ViewAllProfiles ProfileCard={ProfileCard}/>

        </PageLayout>
  )
}