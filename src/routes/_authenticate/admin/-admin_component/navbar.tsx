import { Link } from '@tanstack/react-router';

export default function AdminNav() {
  return (
    <div>
      <ul className="flex list-none gap-4 justify-evenly items-center">
        <li>
          <Link to="/admin">Main</Link>
        </li>
        <li>
          <Link to='/admin/approvals'>Approvals</Link>
        </li>
      </ul>
    </div>
  );
}
