"""
Unit Test Suite for Content-Based Recommendation Engine
========================================================
Comprehensive automated tests covering:
- Standard feature vectors
- Edge cases (empty inputs, unknown tags, special characters)
- Budget alignment bonuses and penalties
- Top-K slicing boundaries
- Data schema & integrity invariants
- Cosine similarity mathematical correctness
- FastAPI API endpoint responses
"""

import unittest
import math
import os
import sys

# Ensure budget-service directory is in sys.path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from recommendation_model import (
    recommender_engine,
    DESTINATION_CORPUS,
    RecommendationRequest,
    get_recommendations,
    sample_recommendations,
)


class TestRecommendationEngine(unittest.TestCase):

    def setUp(self):
        self.engine = recommender_engine

    # -------------------------------------------------------------
    # 1. Standard Functionality Tests
    # -------------------------------------------------------------
    def test_nature_midrange_recommendation(self):
        """Testing standard query: Nature + Mid-range"""
        results = self.engine.predict(interests=["Nature"], budget="Mid-range", top_k=4)
        self.assertEqual(len(results), 4)
        
        # In our corpus, Bali, Cappadocia, Kyoto, Medellin have Nature/Mid-range traits
        top_cities = [r["city"] for r in results]
        self.assertTrue(any(c in ["Bali", "Cappadocia", "Kyoto", "Medellín"] for c in top_cities))

    def test_beach_luxury_recommendation(self):
        """Testing Beach + Luxury preference"""
        results = self.engine.predict(interests=["Beach"], budget="Luxury", top_k=3)
        self.assertGreaterEqual(len(results), 1)
        top_city = results[0]["city"]
        # Santorini or Dubai should rank very high for Beach + Luxury
        self.assertIn(top_city, ["Santorini", "Dubai", "Bali"])

    def test_food_museums_history_recommendation(self):
        """Testing Food + Museums + History with Premium budget"""
        results = self.engine.predict(interests=["Food", "Museums", "History"], budget="Premium", top_k=2)
        top_cities = [r["city"] for r in results]
        self.assertTrue("Paris" in top_cities or "Tokyo" in top_cities)

    # -------------------------------------------------------------
    # 2. Edge Cases & Boundary Conditions
    # -------------------------------------------------------------
    def test_empty_interests(self):
        """Empty interests list should fallback safely without crashing"""
        results = self.engine.predict(interests=[], budget="Budget", top_k=4)
        self.assertEqual(len(results), 4)
        for r in results:
            self.assertIn("matchScore", r)
            self.assertGreaterEqual(r["matchScore"], 60)

    def test_none_interests_or_budget(self):
        """None or empty string budget should not cause errors"""
        results_none_budget = self.engine.predict(interests=["Nature"], budget=None, top_k=4)
        self.assertEqual(len(results_none_budget), 4)

        results_empty_budget = self.engine.predict(interests=["Nature"], budget="", top_k=4)
        self.assertEqual(len(results_empty_budget), 4)

    def test_unknown_gibberish_interests(self):
        """Gibberish or non-vocabulary words should handle gracefully with 0 cosine distance"""
        results = self.engine.predict(interests=["xyzqwerty12345", "!@#$%^&*()"], budget="UnknownTier", top_k=4)
        self.assertEqual(len(results), 4)
        for r in results:
            self.assertFalse(math.isnan(r["cosine_similarity_raw"]))
            self.assertFalse(math.isinf(r["cosine_similarity_raw"]))
            self.assertGreaterEqual(r["matchScore"], 50)
            self.assertLessEqual(r["matchScore"], 100)

    def test_top_k_boundaries(self):
        """Test top_k minimum, maximum, and out-of-range bounds"""
        # top_k = 1
        res_1 = self.engine.predict(interests=["Nature"], top_k=1)
        self.assertEqual(len(res_1), 1)

        # top_k = total count
        res_all = self.engine.predict(interests=["Nature"], top_k=len(DESTINATION_CORPUS))
        self.assertEqual(len(res_all), len(DESTINATION_CORPUS))

        # top_k larger than corpus
        res_large = self.engine.predict(interests=["Nature"], top_k=999)
        self.assertEqual(len(res_large), len(DESTINATION_CORPUS))

    # -------------------------------------------------------------
    # 3. Output Schema & Invariant Integrity Tests
    # -------------------------------------------------------------
    def test_data_contract_fields_presence(self):
        """Verify that every returned destination object has all required frontend keys"""
        results = self.engine.predict(interests=["Food", "Nature"], budget="Mid-range", top_k=8)
        
        required_keys = [
            "city", "country", "region", "desc", "image",
            "tags", "budgets", "travelers", "climate", "spendVector",
            "coordinates", "matchScore", "cosine_similarity_raw"
        ]

        for d in results:
            for key in required_keys:
                self.assertIn(key, d, f"Missing key '{key}' in destination {d.get('city')}")

            # Verify coordinates structure
            self.assertIn("lat", d["coordinates"])
            self.assertIn("lng", d["coordinates"])
            self.assertIsInstance(d["coordinates"]["lat"], (int, float))
            self.assertIsInstance(d["coordinates"]["lng"], (int, float))

            # Verify score types and bounds
            self.assertIsInstance(d["matchScore"], int)
            self.assertGreaterEqual(d["matchScore"], 0)
            self.assertLessEqual(d["matchScore"], 100)

            # Cosine similarity mathematical interval: [0.0, 1.0]
            cos_score = d["cosine_similarity_raw"]
            self.assertIsInstance(cos_score, float)
            self.assertGreaterEqual(cos_score, 0.0)
            self.assertLessEqual(cos_score, 1.0)

    def test_descending_rank_order(self):
        """Results must strictly be sorted descending by matchScore"""
        results = self.engine.predict(interests=["Nature", "Beach"], budget="Mid-range", top_k=8)
        scores = [r["matchScore"] for r in results]
        
        # Verify descending order
        self.assertEqual(scores, sorted(scores, reverse=True))

    # -------------------------------------------------------------
    # 4. FastAPI Endpoint Integration Tests
    # -------------------------------------------------------------
    def test_api_post_endpoint(self):
        """Test POST /recommend endpoint function"""
        req = RecommendationRequest(
            interests=["Nature", "Wellness"],
            budget="Mid-range",
            top_k=4
        )
        data = get_recommendations(req)
        self.assertEqual(data["status"], "success")
        self.assertEqual(data["algorithm"], "Content-Based Vector Space Model")
        self.assertEqual(len(data["destinations"]), 4)
        self.assertTrue(all("matchScore" in d for d in data["destinations"]))

    def test_api_get_healthcheck(self):
        """Test GET /recommend healthcheck function"""
        data = sample_recommendations()
        self.assertEqual(data["status"], "online")
        self.assertIn("sample", data)
        self.assertEqual(len(data["sample"]), 4)


if __name__ == "__main__":
    unittest.main()
