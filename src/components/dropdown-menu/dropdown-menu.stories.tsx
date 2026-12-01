import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import DropdownMenu from './dropdown-menu';
import type {
  DropdownMenuPlacement,
  DropdownMenuProps,
  DropdownMenuSide,
} from './dropdown-menu.types';

const meta: Meta<DropdownMenuProps> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenu,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'Contenido: Trigger + Content',
      table: { category: 'Contenido' },
    },
    modal: {
      control: 'boolean',
      description: 'Modo modal (reserva de API; sin efecto hoy)',
      table: { category: 'Estado' },
    },
    onOpenChange: {
      action: 'openChange',
      description: 'Callback al abrir/cerrar el menú',
      table: { category: 'Eventos' },
    },
  },
};

export default meta;
type Story = StoryObj<DropdownMenuProps>;

export const Default: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Open menu'>
        Open Menu
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
        <DropdownMenu.Item>Settings</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>Logout</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='User menu'>
        User Menu
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item icon='user' iconCategory='nav'>
          Profile
        </DropdownMenu.Item>
        <DropdownMenu.Item icon='settings' iconCategory='nav'>
          Settings
        </DropdownMenu.Item>
        <DropdownMenu.Item icon='bell' iconCategory='action'>
          Notifications
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item icon='logOut' iconCategory='nav'>
          Logout
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const WithCheckboxes: Story = {
  render: () => {
    const [filters, setFilters] = useState({
      active: true,
      pending: true,
      archived: false,
    });
    const [sort, setSort] = useState('name');

    return (
      <DropdownMenu>
        <DropdownMenu.Trigger aria-label='Filter options'>
          Filter Options
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>Filters</DropdownMenu.Label>
          <DropdownMenu.CheckboxItem
            value='active'
            checked={filters.active}
            onCheckedChange={(checked) =>
              setFilters((current) => ({ ...current, active: checked }))
            }
          >
            Active
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.CheckboxItem
            value='pending'
            checked={filters.pending}
            onCheckedChange={(checked) =>
              setFilters((current) => ({ ...current, pending: checked }))
            }
          >
            Pending
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.CheckboxItem
            value='archived'
            checked={filters.archived}
            onCheckedChange={(checked) =>
              setFilters((current) => ({ ...current, archived: checked }))
            }
          >
            Archived
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.Separator />
          <DropdownMenu.Label>Sort</DropdownMenu.Label>
          <DropdownMenu.RadioItem
            value='name'
            checked={sort === 'name'}
            onCheckedChange={setSort}
          >
            By Name
          </DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem
            value='date'
            checked={sort === 'date'}
            onCheckedChange={setSort}
          >
            By Date
          </DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem
            value='status'
            checked={sort === 'status'}
            onCheckedChange={setSort}
          >
            By Status
          </DropdownMenu.RadioItem>
        </DropdownMenu.Content>
      </DropdownMenu>
    );
  },
};

export const WithShortcuts: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Actions'>Actions</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item shortcut='⌘N'>New File</DropdownMenu.Item>
        <DropdownMenu.Item shortcut='⌘O'>Open File</DropdownMenu.Item>
        <DropdownMenu.Item shortcut='⌘S'>Save</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item shortcut='⌘Z'>Undo</DropdownMenu.Item>
        <DropdownMenu.Item shortcut='⌘⇧Z'>Redo</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const WithDisabled: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='With disabled'>
        With Disabled
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Enabled Item</DropdownMenu.Item>
        <DropdownMenu.Item disabled>Disabled Item</DropdownMenu.Item>
        <DropdownMenu.Item>Another Enabled</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const InsetItems: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Inset items'>
        Inset Items
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>Sections</DropdownMenu.Label>
        <DropdownMenu.Item inset>Dashboard</DropdownMenu.Item>
        <DropdownMenu.Item inset>Reports</DropdownMenu.Item>
        <DropdownMenu.Item inset>Analytics</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>Settings</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

// --- Anclaje: side × placement (glosario: left→start, right→end; align→placement) ---

const sides: DropdownMenuSide[] = ['top', 'bottom', 'start', 'end'];
const placements: DropdownMenuPlacement[] = ['start', 'center', 'end'];

export const SideTop: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Top menu'>
        Opens Upward
      </DropdownMenu.Trigger>
      <DropdownMenu.Content side='top'>
        <DropdownMenu.Item>Option 1</DropdownMenu.Item>
        <DropdownMenu.Item>Option 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const SideStart: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Side start'>
        Opens To The Left
      </DropdownMenu.Trigger>
      <DropdownMenu.Content side='start'>
        <DropdownMenu.Item>Option 1</DropdownMenu.Item>
        <DropdownMenu.Item>Option 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const SideEnd: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Side end'>
        Opens To The Right
      </DropdownMenu.Trigger>
      <DropdownMenu.Content side='end'>
        <DropdownMenu.Item>Option 1</DropdownMenu.Item>
        <DropdownMenu.Item>Option 2</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const PlacementEnd: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Placement end'>
        Placement End
      </DropdownMenu.Trigger>
      <DropdownMenu.Content placement='end'>
        <DropdownMenu.Item>Option 1</DropdownMenu.Item>
        <DropdownMenu.Item>Option 2</DropdownMenu.Item>
        <DropdownMenu.Item>Option 3</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const PlacementCenter: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Placement center'>
        Placement Center
      </DropdownMenu.Trigger>
      <DropdownMenu.Content placement='center'>
        <DropdownMenu.Item>Option 1</DropdownMenu.Item>
        <DropdownMenu.Item>Option 2</DropdownMenu.Item>
        <DropdownMenu.Item>Option 3</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

export const AllSides: Story = {
  render: () => (
    <div className='flex flex-wrap gap-btc-3'>
      {sides.map((side) => (
        <DropdownMenu key={side}>
          <DropdownMenu.Trigger aria-label={`Side ${side}`}>
            side={side}
          </DropdownMenu.Trigger>
          <DropdownMenu.Content side={side}>
            <DropdownMenu.Item>Option 1</DropdownMenu.Item>
            <DropdownMenu.Item>Option 2</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      ))}
    </div>
  ),
};

export const AllPlacements: Story = {
  render: () => (
    <div className='flex flex-wrap gap-btc-3'>
      {placements.map((placement) => (
        <DropdownMenu key={placement}>
          <DropdownMenu.Trigger aria-label={`Placement ${placement}`}>
            placement={placement}
          </DropdownMenu.Trigger>
          <DropdownMenu.Content placement={placement}>
            <DropdownMenu.Item>Option 1</DropdownMenu.Item>
            <DropdownMenu.Item>Option 2</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      ))}
    </div>
  ),
};

// --- Dark Mode ---

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div className='p-btc-4 bg-btc-app' data-theme='dark'>
        <Story />
      </div>
    ),
  ],
  render: () => (
    <DropdownMenu>
      <DropdownMenu.Trigger aria-label='Open menu'>
        Open Menu
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>Cuenta</DropdownMenu.Label>
        <DropdownMenu.Item icon='user' iconCategory='nav'>
          Profile
        </DropdownMenu.Item>
        <DropdownMenu.Item icon='settings' iconCategory='nav'>
          Settings
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item disabled>Logout</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};

// --- Playground (controles interactivos) ---

export const Playground: Story = {
  args: { modal: false },
  render: (args) => (
    <DropdownMenu {...args}>
      <DropdownMenu.Trigger aria-label='Playground menu'>
        Open Menu
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item icon='edit' iconCategory='action'>
          Edit
        </DropdownMenu.Item>
        <DropdownMenu.Item shortcut='⌘D'>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item disabled>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  ),
};
