import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import { red } from "@mui/material/colors";
interface User {
  user: {
    avatar_url: string;
    followers: number;
    following: number;
    public_repos: number;
    name: string | null;
    login: string;
    created_at: string;
    url: string;
  };
}
export const UserCard: React.FC<User> = ({ user }) => {
  const dateString = user.created_at;
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());
  const formattedDate = `${day}/${month}/${year}`;

  const displayName = user.name ?? user.login;
  const firstLetter = displayName.charAt(0);
  return (
    <>
      <Card sx={{ maxWidth: 345 }}>
        <CardHeader
          avatar={
            <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
              {firstLetter}
            </Avatar>
          }
          title={displayName}
          subheader={formattedDate} // ne zaman katıldığı
        />

        <CardMedia
          component="img"
          height="194"
          image={user.avatar_url}
          alt={`${displayName} profil fotoğrafı`}
        />
        <CardContent>Followers: {user.followers}</CardContent>
        <CardContent>Following: {user.following}</CardContent>
        <CardContent>Public Repos: {user.public_repos}</CardContent>
      </Card>
    </>
  );
};
