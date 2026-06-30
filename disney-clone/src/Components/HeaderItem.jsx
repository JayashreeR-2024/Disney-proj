
import React from 'react';

function HeaderItem({ name, Icon }) {
  return (
    <div className="flex items-center gap-2 text-white hover:text-gray-300 cursor-pointer">
      <Icon className="text-xl" />
      <span className="text-sm">{name}</span>
    </div>
  );
}

export default HeaderItem;