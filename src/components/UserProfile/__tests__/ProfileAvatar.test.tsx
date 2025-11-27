import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileAvatar from '../ProfileAvatar';

describe('ProfileAvatar', () => {
  it('shows avatar image in display mode', () => {
    render(
      <ProfileAvatar
        avatarUrl="https://img.com/a.png"
        setAvatar={() => {}}
        isEditing={false}
      />
    );

    expect(screen.getByRole('img')).toHaveAttribute(
      'src',
      'https://img.com/a.png'
    );
  });

  it('shows input in edit mode', () => {
    render(
      <ProfileAvatar avatarUrl="" setAvatar={() => {}} isEditing={true} />
    );

    expect(screen.getByPlaceholderText(/avatar url/i)).toBeInTheDocument();
  });
});
