# Quickstart Guide: CS2 Tournament Platform

**Date**: 2024-10-02  
**Feature**: CS2 Tournament Platform  
**Purpose**: End-to-end validation of the tournament platform functionality

## Prerequisites

- Docker and Docker Compose installed
- Git installed
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Setup Instructions

### 1. Clone and Setup
```bash
# Navigate to the project directory (already cloned)
cd cs2tournament-ui
cp .env.example .env.local
# Edit .env.local with your configuration
```

### 2. Environment Configuration
Create `.env.local` with the following variables:
```env
# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/cs2tournament"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Steam Authentication
STEAM_API_KEY="your-steam-api-key"
```

### 3. Start Services
```bash
# Start all services with Docker Compose
docker-compose up -d

# Wait for services to be ready (about 30 seconds)
docker-compose logs -f
```

### 4. Database Setup
```bash
# Run database migrations
docker-compose exec app npx prisma migrate dev

# Seed with mock data
docker-compose exec app npx prisma db seed
```

## User Journey Testing

### Scenario 1: New User Registration and Tournament Discovery

**Objective**: Validate the complete user onboarding flow

**Steps**:
1. **Open Application**
   - Navigate to `http://localhost:3000`
   - Verify landing page loads with Steam login button
   - Confirm responsive design on mobile viewport

2. **Steam Authentication**
   - Click "Login with Steam"
   - Complete Steam OpenID flow
   - Verify successful redirect back to application
   - Confirm user profile information is displayed

3. **Browse Tournaments**
   - Navigate to tournaments page
   - Verify list of tournaments displays correctly
   - Check tournament cards show: name, map, status, dates, player count
   - Test filtering by tournament status
   - Verify pagination works correctly

4. **View Tournament Details**
   - Click on a tournament card
   - Verify detailed tournament information page
   - Check all required fields are displayed
   - Confirm registration button is visible and enabled

**Expected Results**:
- Landing page loads in <2 seconds
- Steam authentication completes successfully
- Tournament list displays with proper formatting
- Tournament details page shows complete information
- All interactions work on mobile devices

### Scenario 2: Tournament Registration Flow

**Objective**: Validate tournament registration functionality

**Steps**:
1. **Select Tournament**
   - Choose a tournament with "REGISTRATION_OPEN" status
   - Verify registration deadline hasn't passed
   - Confirm tournament isn't full

2. **Register for Tournament**
   - Click "Register for Tournament" button
   - Verify registration confirmation message
   - Check user's registration appears in their dashboard

3. **Verify Registration**
   - Navigate to user dashboard
   - Confirm tournament appears in "My Registrations"
   - Check registration status is "CONFIRMED"

**Expected Results**:
- Registration completes in 3 clicks or fewer
- User receives clear confirmation
- Registration appears in user dashboard
- Tournament player count increases by 1

### Scenario 3: Registration Constraints and Error Handling

**Objective**: Validate business rules and error handling

**Steps**:
1. **Test Full Tournament**
   - Attempt to register for a full tournament
   - Verify appropriate error message is displayed
   - Confirm registration button is disabled

2. **Test Expired Registration**
   - Try to register for tournament past registration deadline
   - Verify error message about deadline
   - Confirm registration is not allowed

3. **Test Duplicate Registration**
   - Attempt to register for same tournament twice
   - Verify "Already registered" error message
   - Confirm no duplicate registrations created

4. **Test Unregistration**
   - Cancel existing registration
   - Verify unregistration confirmation
   - Check tournament player count decreases

**Expected Results**:
- Clear error messages for all constraint violations
- No invalid registrations are created
- User interface reflects current state accurately

### Scenario 4: Mobile Responsiveness and Accessibility

**Objective**: Validate mobile experience and accessibility

**Steps**:
1. **Mobile Viewport Testing**
   - Test on various mobile screen sizes (320px, 375px, 414px)
   - Verify all content is readable and accessible
   - Test touch interactions work properly

2. **Keyboard Navigation**
   - Navigate entire application using only keyboard
   - Verify all interactive elements are reachable
   - Check focus indicators are visible

3. **Screen Reader Testing**
   - Use screen reader to navigate application
   - Verify all content is announced properly
   - Check form labels and button descriptions

**Expected Results**:
- Application works on all tested screen sizes
- Full keyboard navigation support
- Screen reader compatibility

## Performance Validation

### Core Web Vitals Testing
```bash
# Run Lighthouse audit
npx lighthouse http://localhost:3000 --output=html --output-path=./lighthouse-report.html
```

**Target Metrics**:
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Cumulative Layout Shift: <0.1
- Overall Lighthouse Score: >90

### Load Testing
```bash
# Test API endpoints with load
npx autocannon -c 10 -d 30 http://localhost:3000/api/tournaments
```

**Target Metrics**:
- Response time p95: <200ms
- Throughput: >100 requests/second
- Error rate: <1%

## Data Validation

### Database Integrity
```bash
# Verify database constraints
docker-compose exec app npx prisma studio
```

**Checks**:
- User registrations are properly linked to tournaments
- Tournament player counts match actual registrations
- No orphaned records exist
- All foreign key constraints are enforced

### Mock Data Verification
- Verify 5 mock users are created
- Confirm 10 mock tournaments with various statuses
- Check 15 mock registrations with realistic data
- Validate all dates are in correct chronological order

## Troubleshooting

### Common Issues

1. **Steam Authentication Fails**
   - Verify STEAM_API_KEY is set correctly
   - Check NEXTAUTH_URL matches your domain
   - Ensure Steam OpenID redirect URL is configured

2. **Database Connection Issues**
   - Verify PostgreSQL container is running
   - Check DATABASE_URL format
   - Ensure database migrations have run

3. **Performance Issues**
   - Check Docker resource allocation
   - Verify database indexes are created
   - Monitor container logs for errors

### Debug Commands
```bash
# Check service status
docker-compose ps

# View application logs
docker-compose logs app

# View database logs
docker-compose logs postgres

# Access database directly
docker-compose exec postgres psql -U postgres -d cs2tournament
```

## Success Criteria

The quickstart is considered successful when:

- [ ] All user scenarios complete without errors
- [ ] Performance targets are met
- [ ] Mobile responsiveness works on all tested devices
- [ ] Accessibility requirements are satisfied
- [ ] Database integrity is maintained
- [ ] Error handling works as expected
- [ ] Mock data is properly seeded and accessible

## Next Steps

After successful quickstart validation:

1. Run full test suite: `npm test`
2. Execute E2E tests: `npm run test:e2e`
3. Deploy to staging environment
4. Conduct user acceptance testing
5. Prepare for production deployment
