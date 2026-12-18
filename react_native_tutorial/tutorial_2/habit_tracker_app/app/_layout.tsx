import { Stack, useRouter } from 'expo-router';
import React, { useEffect } from 'react';


function RouteGuard({ children }: { children: React.ReactNode }) {

  const router = useRouter();
  const isAuth: boolean = false;

  useEffect(() => {
    if (!isAuth) {
      router.replace("/auth");
    }
  });

  return (<>{children}</>)

}

const RootLayout = () => {
  return (
    <RouteGuard>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false
          }} />
      </Stack>
    </RouteGuard>

  )
}

export default RootLayout