import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileActions from '../ProfileActions';

describe('ProfileActions', () => {
  it('renders edit button when not editing', () => {
    render(
      <ProfileActions
        isEditing={false}
        onEdit={() => {}}
        onSave={() => {}}
        onCancel={() => {}}
      />
    );

    expect(screen.getByText(/edit profile/i)).toBeInTheDocument();
  });

  it('renders save and cancel when editing', () => {
    render(
      <ProfileActions
        isEditing={true}
        onEdit={() => {}}
        onSave={() => {}}
        onCancel={() => {}}
      />
    );

    expect(screen.getByText(/save/i)).toBeInTheDocument();
    expect(screen.getByText(/cancel/i)).toBeInTheDocument();
  });
});
