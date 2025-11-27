import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileNameField from '../ProfileNameField';

describe('ProfileNameField', () => {
  it('shows name in view mode', () => {
    render(
      <ProfileNameField value="Ash" setValue={() => {}} isEditing={false} />
    );
    expect(screen.getByText('Ash')).toBeInTheDocument();
  });

  it('shows input in edit mode', () => {
    render(
      <ProfileNameField value="Ash" setValue={() => {}} isEditing={true} />
    );
    expect(screen.getByDisplayValue('Ash')).toBeInTheDocument();
  });
});
