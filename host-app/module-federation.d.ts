declare module 'mfeRjs/Button' {
  const Button: React.ComponentType;
  export default Button;
}

declare module 'mfeRjs/Dashboard' {
  import { UserProfile } from './types/User';
  const Dashboard: React.ComponentType<{ userProfile: UserProfile }>;
  export default Dashboard;
}

declare module 'mfeRjs/UserInfo' {
  import { UserInfo } from './types/User';
  const UserInfo: React.ComponentType<{ userInfo: UserInfo }>;
  export default UserInfo;
}

declare module 'mfeNjs/Button' {
  const Button: React.ComponentType;
  export default Button;
}

declare module 'mfeNjs/Dashboard' {
  import { UserProfile } from './types/User';
  const Dashboard: React.ComponentType<{ userProfile: UserProfile }>;
  export default Dashboard;
}

declare module 'mfeNjs/UserInfo' {
  import { UserInfo } from './types/User';
  const UserInfo: React.ComponentType<{ userInfo: UserInfo }>;
  export default UserInfo;
}
