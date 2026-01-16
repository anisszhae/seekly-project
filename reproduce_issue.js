console.log("Starting reproduction script...");

// Sample community data
let communityData = [
    {
        id: 'community-1',
        name: 'Komunitas Pencari Barang Hilang Jakarta Selatan',
        location: 'Jakarta Selatan',
        itemTypes: ['Dompet & Identitas', 'HP & Elektronik', 'Kunci', 'Dokumen Penting'],
        description: 'Komunitas relawan yang membantu pencarian barang hilang di wilayah Jakarta Selatan',
        memberCount: 1247,
        activeReports: 23,
        foundItems: 89,
        verified: true,
        adminContact: 'admin@js.com',
        rating: 4.8,
        coordinates: { lat: -6.254, lng: 106.822 },
        isActive: true,
        lastActivity: '2024-01-15',
        isOfficial: true,
        verificationStatus: 'verified'
    },
    {
        id: 'community-2',
        name: 'Komunitas Barang Hilang Hewan Peliharaan',
        location: 'Bandung',
        itemTypes: ['Hewan Peliharaan', 'Kucing', 'Anjing', 'Burung'],
        description: 'Komunitas khusus untuk membantu pencarian hewan peliharaan yang hilang',
        memberCount: 892,
        activeReports: 15,
        foundItems: 67,
        verified: true,
        adminContact: 'admin@hewan.com',
        rating: 4.9,
        coordinates: { lat: -6.917, lng: 107.619 },
        isActive: true,
        lastActivity: '2024-01-14',
        isOfficial: false,
        verificationStatus: 'verified'
    },
    {
        id: 'community-3',
        name: 'Lost & Found Bandung',
        location: 'Bandung',
        itemTypes: ['HP & Elektronik', 'Dompet & Identitas', 'Kendaraan Hilang', 'Laptop'],
        description: 'Komunitas pencarian barang hilang di kota Bandung',
        memberCount: 2156,
        activeReports: 42,
        foundItems: 156,
        verified: true,
        adminContact: 'admin@bandung.com',
        rating: 4.7,
        coordinates: { lat: -6.903, lng: 107.618 },
        isActive: true,
        lastActivity: '2024-01-15',
        isOfficial: true,
        verificationStatus: 'pending'
    },
    {
        id: 'community-4',
        name: 'Komunitas Kendaraan Hilang Jakarta',
        location: 'Jakarta Pusat',
        itemTypes: ['Kendaraan Hilang', 'Motor', 'Mobil', 'Sepeda'],
        description: 'Komunitas khusus untuk pencarian kendaraan hilang di wilayah Jakarta',
        memberCount: 987,
        activeReports: 18,
        foundItems: 43,
        verified: false,
        adminContact: 'admin@jakarta.com',
        rating: 4.5,
        coordinates: { lat: -6.186, lng: 106.829 },
        isActive: true,
        lastActivity: '2024-01-13',
        isOfficial: false,
        verificationStatus: 'none'
    },
    {
        id: 'community-5',
        name: 'Komunitas Pencari Barang Hilang Surabaya',
        location: 'Surabaya',
        itemTypes: ['Dompet & Identitas', 'HP & Elektronik', 'Kunci', 'Dokumen Penting'],
        description: 'Komunitas relawan yang membantu pencarian barang hilang di wilayah Surabaya',
        memberCount: 756,
        activeReports: 12,
        foundItems: 54,
        verified: true,
        adminContact: 'admin@surabaya.com',
        rating: 4.6,
        coordinates: { lat: -7.257, lng: 112.752 },
        isActive: true,
        lastActivity: '2024-01-14',
        isOfficial: false,
        verificationStatus: 'verified'
    }
];

let communities = [...communityData];
let filteredCommunities = [];
let searchTerm = 'Jakarta';
let selectedLocation = '';
let selectedItemType = '';
let selectedTimeRange = '';

function filterCommunities() {
    try {
        let result = [...communities];

        // Filter by search term
        if (searchTerm) {
            const term = searchTerm.toLowerCase();
            result = result.filter(community => 
                community.name.toLowerCase().includes(term) ||
                community.description.toLowerCase().includes(term) ||
                community.location.toLowerCase().includes(term) ||
                community.itemTypes.some(type => type.toLowerCase().includes(term))
            );
        }

        // Filter by location
        if (selectedLocation) {
            result = result.filter(community => community.location === selectedLocation);
        }

        // Filter by item type
        if (selectedItemType) {
            result = result.filter(community => community.itemTypes.includes(selectedItemType));
        }

        filteredCommunities = result;
        console.log(`Filtered count: ${filteredCommunities.length}`);
    } catch (e) {
        console.error("Error in filterCommunities:", e);
    }
}

// Test case 1: Search "Jakarta"
console.log("Test 1: Search 'Jakarta'");
searchTerm = 'Jakarta';
filterCommunities();

// Test case 2: Search with empty string
console.log("Test 2: Empty search");
searchTerm = '';
filterCommunities();

// Test case 3: Search "Komunitas"
console.log("Test 3: Search 'Komunitas'");
searchTerm = 'Komunitas';
filterCommunities();

// Test case 4: Search something that doesn't exist
console.log("Test 4: Search 'NonExistent'");
searchTerm = 'NonExistent';
filterCommunities();

console.log("Reproduction script finished.");
