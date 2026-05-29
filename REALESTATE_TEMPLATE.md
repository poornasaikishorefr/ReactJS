# Real Estate Listing Template

## Redux Slices

**propertySlice.js**
```javascript
initialState = {
  properties: [
    {
      id: 1,
      title: 'Modern Apartment',
      price: 250000,
      bedrooms: 3,
      bathrooms: 2,
      location: 'Downtown',
      area: 1200,
      image: '🏢',
      type: 'Apartment',
      saved: false
    }
  ],
  status: 'idle'
}

addProperty: Create new listing (only for sellers)
deleteProperty: Delete listing
updateProperty: Edit listing
saveProperty: Save/unsave property
```

**filterSlice.js**
```javascript
filters = {
  priceRange: [0, 1000000],
  bedrooms: 0,
  location: '',
  propertyType: 'all'
}

setFilter: Update filters
```

## Components

**PropertyCard.jsx**
- Show image, price, beds, baths, location
- Save button (heart icon)
- View detail button

**PropertyDetail.jsx**
- Full property info
- Agent contact button
- Photo gallery
- Map location

**FilterForm.jsx** (Dynamic)
```javascript
fields = [
  { name: 'minPrice', type: 'number' },
  { name: 'maxPrice', type: 'number' },
  { name: 'bedrooms', type: 'number' },
  { name: 'location', type: 'text' },
  { name: 'propertyType', type: 'select', options: ['Apartment', 'House', 'Condo'] }
]
```

## Pages

**PropertiesPage.jsx** - Browse with filters
**PropertyDetailPage.jsx** - Full property details
**SavedPage.jsx** - Bookmarked properties
**CreateListingPage.jsx** - Post new property (for sellers)

## Key Features
- Advanced filtering (price range slider)
- Saved properties (localStorage)
- Property type categorization
- Agent/seller information
- Contact/inquiry button

**Difficulty: MEDIUM-HARD** - More filtering logic needed
