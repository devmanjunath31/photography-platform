import React from 'react';
import Menuitems from './MenuItems';
import { useLocation } from 'react-router';
import { Box, List } from '@mui/material';
import NavItem from './NavItem';
import NavGroup from './NavGroup/NavGroup';

const SidebarItems = () => {
  const { pathname } = useLocation();
  const pathDirect = pathname;

  // Separate the "Sign Out" item from the rest
  const menuItems = Menuitems.filter(item => item.title !== 'Sign Out');
  const signOutItem = Menuitems.find(item => item.title === 'Sign Out');

  return (
    <Box
      sx={{
        px: 3,
        height: 'calc(100vh - 84px)', // Adjust according to the header height
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between', // Distribute space between items and button
      }}
    >
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <List sx={{ pt: 0 }} className="sidebarNav">
          {menuItems.map((item) => {
            // {/********SubHeader**********/}
            if (item.subheader) {
              return <NavGroup item={item} key={item.subheader} />;
            } else {
              return (
                <NavItem item={item} key={item.id} pathDirect={pathDirect} />
              );
            }
          })}
        </List>
      </Box>

      {/* Sign Out at the bottom */}
      {signOutItem && (
        <Box
          sx={{
            px: 2,
            py: 1,
            borderTop: '1px solid',
            borderColor: 'divider',
            backgroundColor: 'background.paper', // Ensure consistent background color
          }}
        >
          <NavItem item={signOutItem} pathDirect={pathDirect} />
        </Box>
      )}
    </Box>
  );
};

export default SidebarItems;
