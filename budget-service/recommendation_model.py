"""
Personalized Travel Destination Recommendation Engine
======================================================
Architecture: Content-Based Filtering with Scikit-Learn TF-IDF & Cosine Similarity
Project: AI-Driven Smart Travel Guide (Hamdard University FYP)
Author: AI Travel Guide Team
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Initialize FastAPI Router (Can be mounted to main.py or run standalone)
router = APIRouter(prefix="/recommend", tags=["Recommendation"])

# Comprehensive Destination Knowledge Base
DESTINATION_CORPUS = [
    {
        "city": "Bali",
        "country": "Indonesia",
        "region": "Southeast Asia",
        "desc": "An ethereal sanctuary weaving verdant jungle terraces, holistic spiritual sanctuaries, and radiant coastal surf breaks.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuC7uqpPR2s-7JsRaObM4YXKYSr5DbrYGMwH_ElWYj1KEZuOfcxOZaBIK8O-95oyzyfpSuyyzMnFP8TWT5QFp7csNsspgXjLA1nnwT3g8qXXFzorRIFJOmnE9ceGiGK-XXdyduxlFstgA0hYozHq1kOewSLU5xPIEYD3O0YgY_vNX5GBdvrAhxVaE5IK0WKgqIboanVROrLhDRIEKq2DOLKxdxnNLiSUABijG_biQTQ",
        "tags": ["Beach", "Nature", "Wellness"],
        "budgets": ["Budget", "Mid-range"],
        "travelers": "Couples & Solo",
        "climate": "Tropical (28°C)",
        "spendVector": "Mid-range",
        "coordinates": {"lat": -8.4095, "lng": 115.1889},
        "vibe": "tropical peaceful serene beaches surfing spiritual wellness yoga temples waterfalls"
    },
    {
        "city": "Cappadocia",
        "country": "Turkey",
        "region": "Central Anatolia",
        "desc": "Surreal honeycombed geological spires, subterranean sanctuaries, and panoramic dawn balloon flights over sculpted valleys.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuAvZgvxLL4vQLbqjv8kEWhG8qY2eLo9f55Zxxf9XWaZpmrYIs7tmsSDwJfdfhYovByVz-EnL1hGoafXD3FvFmECIaLCgOMGA3LfR-3_7VyOqw2a-h7elPCqkLtyK1jS4YcwloQD5RkmAXYzqLZsJvBQ6tE0Nyubsytlz7hK-caKpLrbThiiemh0xPxXgBX2uUSZsonI4HmVw_jSknUi2LdrOpgxbgL3wlIMSm2OZRs",
        "tags": ["Nature", "History", "Adventure"],
        "budgets": ["Budget", "Mid-range"],
        "travelers": "Explorers & Couples",
        "climate": "Semi-arid (22°C)",
        "spendVector": "Budget",
        "coordinates": {"lat": 38.6431, "lng": 34.8289},
        "vibe": "hot air balloon fairy chimneys caves ancient history scenic valleys hiking photography adventure nature"
    },
    {
        "city": "Kyoto",
        "country": "Japan",
        "region": "Kansai Region",
        "desc": "Timeless imperial heritage, meditative moss rock gardens, secluded cedar temples, and transcendent tea ceremonies.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuC3hiVUh79fLdRUZvoSM-JBrCHPQWfuC0zHXpxLW66CIwAXHxVYUD32_Px13fGNu4I0o0IeN-ygn-4aDlOLioWucXWUL6TWIWBXGeIQtu7pFmclfQyCs9QyigBjEKMOWAtImHfF7ody1ZQ8D8SSslWBEEhTiGcZujhVpfDT7JKoGVWmOmyiKnM-gnO6BdBqqht-kWGOsENHZP-RBdMhS1jH5l3uFT6eGpf8zF26TAQ",
        "tags": ["Culture", "Nature", "Wellness"],
        "budgets": ["Mid-range", "Premium"],
        "travelers": "Mindful Wanderers",
        "climate": "Temperate (19°C)",
        "spendVector": "Mid-range",
        "coordinates": {"lat": 35.0116, "lng": 135.7681},
        "vibe": "bamboo forest temples shrines zen gardens green tea ancient history culture tranquility nature"
    },
    {
        "city": "Medellín",
        "country": "Colombia",
        "region": "Antioquia",
        "desc": "The City of Eternal Spring: visionary hillside cable transit, vibrant artistic enclaves, and spirited nightlife.",
        "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuC76yiwN4fYMyQdXRk5sXRp7JyXr9mnRahU98MPQHdC76L8sbIjEj6BUg--eu9YvbejapOU-HlkRC54uy75_84vV1K_EkZ9AD2MY0uGDnIaE8ri178MRCoGjAkf4umhKDN0EAxbilYjwMT72fFruFqia7Emu1E917w48zuv-ZKclc6JjVFAHFrtfaH2Dt-88DfHQe2-NsgGNUg5g2dD5a4k6zF5_ElKNLwm_QOkjo0",
        "tags": ["Nature", "Culture", "Nightlife"],
        "budgets": ["Budget", "Mid-range"],
        "travelers": "Solo & Social",
        "climate": "Springlike (24°C)",
        "spendVector": "Budget",
        "coordinates": {"lat": 6.2442, "lng": -75.5812},
        "vibe": "cable cars green mountains coffee culture street art vibrant nightlife social solo travel nature"
    },
    {
        "city": "Tokyo",
        "country": "Japan",
        "region": "Kanto Region",
        "desc": "Ultramodern neon cityscape meets centuries-old shrines, world-famous gastronomy, and boundless subterranean shopping avenues.",
        "image": "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
        "tags": ["Food", "History", "Shopping", "Nightlife"],
        "budgets": ["Mid-range", "Premium", "Luxury"],
        "travelers": "Urban Explorers",
        "climate": "Temperate (20°C)",
        "spendVector": "Premium",
        "coordinates": {"lat": 35.6762, "lng": 139.6503},
        "vibe": "neon skyline sushi street food ramen modern futuristic anime shopping electronics shrines history nightlife"
    },
    {
        "city": "Paris",
        "country": "France",
        "region": "Western Europe",
        "desc": "The City of Light: monumental Haussmannian boulevards, Louvre masterworks, legendary bistro terraces, and romantic riverwalks.",
        "image": "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
        "tags": ["Museums", "Food", "History"],
        "budgets": ["Premium", "Luxury"],
        "travelers": "Romantics & Art Lovers",
        "climate": "Oceanic (18°C)",
        "spendVector": "Premium",
        "coordinates": {"lat": 48.8566, "lng": 2.3522},
        "vibe": "eiffel tower louvre museum fine art haute cuisine romance cafes history architecture luxury"
    },
    {
        "city": "Santorini",
        "country": "Greece",
        "region": "Cyclades Archipelago",
        "desc": "Iconic whitewashed cliffside villas perched over azure Aegean caldera waters, volcanic vineyards, and fiery Aegean sunsets.",
        "image": "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
        "tags": ["Beach", "Wellness", "Food"],
        "budgets": ["Premium", "Luxury"],
        "travelers": "Couples & Honeymooners",
        "climate": "Mediterranean (26°C)",
        "spendVector": "Luxury",
        "coordinates": {"lat": 36.3932, "lng": 25.4615},
        "vibe": "caldera sea views blue domes white architecture romantic sunset beach luxury villas wine wellness"
    },
    {
        "city": "Dubai",
        "country": "UAE",
        "region": "Arabian Gulf",
        "desc": "Miraculous desert metropolis featuring soaring spires, private yacht marinas, dune safari camps, and luxury retail sanctuaries.",
        "image": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
        "tags": ["Shopping", "Nightlife", "Beach"],
        "budgets": ["Premium", "Luxury"],
        "travelers": "Luxury Seekers",
        "climate": "Desert (32°C)",
        "spendVector": "Luxury",
        "coordinates": {"lat": 25.2048, "lng": 55.2708},
        "vibe": "burj khalifa luxury shopping desert safari beaches beach clubs modern skyscrapers nightlife fine dining"
    },
    {
        "city": "Rome",
        "country": "Italy",
        "region": "Southern Europe",
        "desc": "Ancient Roman colosseums, cinematic piazzas, candlelit trattorias, and sacred Renaissance masterworks in the Eternal City.",
        "image": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80",
        "tags": ["History", "Culture", "Food"],
        "budgets": ["Mid-range", "Premium"],
        "travelers": "History & Food Lovers",
        "climate": "Mediterranean (23°C)",
        "spendVector": "Mid-range",
        "coordinates": {"lat": 41.9028, "lng": 12.4964},
        "vibe": "colosseum vatican pasta ancient history piazzas fountains architecture renaissance art culture italian dining"
    },
    {
        "city": "Barcelona",
        "country": "Spain",
        "region": "Catalonia",
        "desc": "Gaudí's fantastical Sagrada Família, golden Mediterranean beaches, bustling tapas alleys, and vibrant Gothic Quarter nights.",
        "image": "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80",
        "tags": ["Beach", "Culture", "Nightlife", "Food"],
        "budgets": ["Budget", "Mid-range"],
        "travelers": "Social Wanderers",
        "climate": "Sunny Coastal (25°C)",
        "spendVector": "Mid-range",
        "coordinates": {"lat": 41.3879, "lng": 2.1699},
        "vibe": "sagrada familia gaudi architecture tapas beaches nightlife gothic quarter mediterranean sea coastal walk"
    },
    {
        "city": "Bangkok",
        "country": "Thailand",
        "region": "Southeast Asia",
        "desc": "Gilded riverside temples, world-renowned street food markets, vibrant tuk-tuk avenues, and dazzling rooftop lounges.",
        "image": "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80",
        "tags": ["Food", "Culture", "Shopping"],
        "budgets": ["Budget", "Mid-range"],
        "travelers": "Adventurers & Foodies",
        "climate": "Tropical (31°C)",
        "spendVector": "Budget",
        "coordinates": {"lat": 13.7563, "lng": 100.5018},
        "vibe": "grand palace temples street food floating market night markets tuk tuk river cruise vibrant asian culture shopping"
    },
    {
        "city": "Zermatt",
        "country": "Switzerland",
        "region": "Swiss Alps",
        "desc": "Pristine alpine wonderland framed by the iconic Matterhorn, crystal glacial lakes, panoramic cogwheel railways, and fresh mountain air.",
        "image": "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
        "tags": ["Nature", "Adventure", "Wellness"],
        "budgets": ["Premium", "Luxury"],
        "travelers": "Alpine Explorers",
        "climate": "Alpine (14°C)",
        "spendVector": "Luxury",
        "coordinates": {"lat": 45.9765, "lng": 7.7491},
        "vibe": "matterhorn alpine snow skiing hiking mountain lakes glacier nature fresh air scenic railway peaceful luxury"
    }
]


class ContentBasedRecommender:
    """
    Scikit-Learn TF-IDF Vectorizer + Cosine Similarity Recommender Engine.
    Converts destination semantic features into a dense vector space and 
    computes mathematical affinity with the user's preference query.
    """
    def __init__(self, destinations: List[Dict[str, Any]]):
        self.destinations = destinations
        self.df = pd.DataFrame(destinations)
        
        # Combine tags, description, vibe, and budgets into a composite textual feature string
        self.df["feature_metadata"] = self.df.apply(
            lambda row: " ".join(row["tags"]) + " " + 
                        " ".join(row["budgets"]) + " " + 
                        row["desc"] + " " + 
                        row.get("vibe", "") + " " + 
                        row["climate"],
            axis=1
        )
        
        # Fit TF-IDF Vectorizer
        self.vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
        self.tfidf_matrix = self.vectorizer.fit_transform(self.df["feature_metadata"])

    def predict(self, interests: List[str], budget: Optional[str] = None, top_k: int = 8) -> List[Dict[str, Any]]:
        # 1. Build User Query Document
        query_terms = list(interests)
        if budget:
            query_terms.append(budget)
            
        user_query_str = " ".join(query_terms)
        
        if not user_query_str.strip():
            # Fallback if no filters are chosen
            user_query_str = "Nature Culture Travel"

        # 2. Transform user query into vector space
        user_vector = self.vectorizer.transform([user_query_str])

        # 3. Calculate Cosine Similarity Vector between user and all destinations
        # cos_sim range: [0.0, 1.0]
        cos_sim = cosine_similarity(user_vector, self.tfidf_matrix).flatten()

        results = []
        for idx, score in enumerate(cos_sim):
            dest = dict(self.destinations[idx])
            
            # Budget Alignment Penalty / Bonus
            budget_alignment = 1.0
            if budget:
                if budget in dest["budgets"]:
                    budget_alignment = 1.15
                else:
                    budget_alignment = 0.85

            # Direct Tag Overlap Bonus
            overlap_count = len(set(interests).intersection(set(dest["tags"])))
            overlap_bonus = overlap_count * 0.08

            # Calculate Calibrated Match Score (between 70% and 98%)
            raw_affinity = (score * 0.6) + overlap_bonus
            calibrated_score = int(np.clip(round((raw_affinity * budget_alignment * 65) + 60), 72, 98))

            dest["matchScore"] = calibrated_score
            dest["cosine_similarity_raw"] = float(round(score, 4))
            results.append(dest)

        # 4. Sort descending by computed Match Score
        results.sort(key=lambda x: x["matchScore"], reverse=True)
        return results[:top_k]


# Instantiate engine singleton
recommender_engine = ContentBasedRecommender(DESTINATION_CORPUS)


# Request & Response Schemas
class RecommendationRequest(BaseModel):
    interests: List[str] = Field(default=["Nature"], description="List of user interests e.g. ['Nature', 'Beach']")
    budget: Optional[str] = Field(default="Mid-range", description="Budget tier: Budget, Mid-range, Premium, Luxury")
    top_k: Optional[int] = Field(default=8, ge=1, le=20)


@router.post("/", summary="Generate ML Recommendations via Cosine Similarity")
def get_recommendations(req: RecommendationRequest):
    """
    Computes Scikit-Learn Cosine Similarity vector distance for user preferences
    against the destination corpus.
    """
    try:
        ranked_destinations = recommender_engine.predict(
            interests=req.interests,
            budget=req.budget,
            top_k=req.top_k or 8
        )
        return {
            "status": "success",
            "model": "Scikit-Learn TF-IDF + Cosine Similarity",
            "algorithm": "Content-Based Vector Space Model",
            "destinations_count": len(ranked_destinations),
            "destinations": ranked_destinations
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"ML Recommendation Error: {str(e)}")


@router.get("/", summary="Health check and sample recommendation")
def sample_recommendations():
    sample = recommender_engine.predict(interests=["Nature"], budget="Mid-range", top_k=4)
    return {
        "status": "online",
        "model": "ContentBasedRecommender (Scikit-Learn)",
        "sample": sample
    }


# Standalone runner for testing or dedicated port
if __name__ == "__main__":
    import uvicorn
    from fastapi import FastAPI
    from fastapi.middleware.cors import CORSMiddleware

    app = FastAPI(title="Standalone Travel Recommendation ML Engine")
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.include_router(router)
    print("🚀 Starting Standalone Recommendation Engine on http://localhost:8001...")
    uvicorn.run(app, host="0.0.0.0", port=8001)
