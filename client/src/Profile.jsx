import PageLayout from "./children/modules/layout/PageLayout";

import ProfileOptions from "./children/modules/functional/ProfilePage/ProfileOptions";

export default function Profile({onLogout}) {
  return (
    // Delete the line below and import PageLayout and ProfileOptions components to build the profile page
    <PageLayout>
      <ProfileOptions/>
    </PageLayout>
  )
}