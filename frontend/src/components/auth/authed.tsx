import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { LogOut, Settings2, User } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

type AuthedProps = {
  children: React.ReactNode;
};

export function SignedIn({ children }: AuthedProps) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending || !session) return null;

  return children;
}

export function SignedOut({ children }: AuthedProps) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending || session) return null;

  return children;
}

type AuthedUserProps = {
  size?: "default" | "sm" | "lg";
};

export function AuthedUser({ size = "default" }: AuthedUserProps) {
  const { data: session, isPending } = authClient.useSession();
  const navigate = useNavigate();

  if (isPending || !session) return null;

  const user = session.user;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        nativeButton={false}
        render={
          <Avatar size={size}>
            {user.image && <AvatarImage src={user.image} alt={user.name} />}
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
        }
      />
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <div className="flex gap-2">
              <Avatar size={size}>
                {user.image && <AvatarImage src={user.image} alt={user.name} />}
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <h3 className="text-sm font-medium leading-none">{user.name}</h3>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => navigate({ to: "/" })}>
            <User />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate({ to: "/" })}>
            <Settings2 />
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive" onClick={() => authClient.signOut()}>
            <LogOut />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
