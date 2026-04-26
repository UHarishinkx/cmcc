"""Assessment calculation and interpretation logic"""
from schemas import SummarySection, AssessmentSummary


def calculate_sensory_total(vision: int, tactile: int, audition: int) -> int:
    """Calculate sensory total (out of 3)"""
    return vision + tactile + audition


def calculate_cognition_total(place: int, person: int, time: int, attention: int, 
                             short_term: int, long_term: int) -> int:
    """Calculate cognition total (out of 4)"""
    # Orientation = place, person, time (if all 1, counts as 1)
    orientation = min(place + person + time, 1) if (place + person + time) > 0 else 0
    attention_val = attention
    memory = min(short_term + long_term, 1) if (short_term + long_term) > 0 else 0
    return orientation + attention_val + memory


def calculate_motor_total(mobility: str, upper_limb: int, lower_limb: int, fine_motor: int) -> int:
    """Calculate motor total (out of 8)"""
    # Mobility scoring: Ambulant=2, Wheelchair=1, Bed=0
    mobility_score = {"Ambulant": 2, "Wheelchair": 1, "Bed": 0}.get(mobility, 0)
    limbs_score = upper_limb + lower_limb + fine_motor
    return mobility_score + limbs_score


def calculate_language_total(comprehension: int, verbal: int, non_verbal: int) -> int:
    """Calculate language total (out of 35)"""
    # Stack scoring based on comprehension weakness
    if comprehension == 0:
        # Severely impaired comprehension
        return 0
    elif comprehension <= 3:
        # Moderate comprehension impairment
        verbal_scaled = min(verbal, 1)
        non_verbal_scaled = min(non_verbal, 6)
        return 5 + verbal_scaled + non_verbal_scaled
    elif comprehension <= 6:
        # Mild comprehension impairment
        return 15 + verbal + non_verbal
    else:
        # Normal comprehension
        return 25 + verbal + non_verbal


def calculate_final_score(sensory_total: int, cognition_total: int, 
                         motor_total: int, language_total: int) -> int:
    """Calculate final score (out of 50)"""
    # Sensory: 3 + Cognition: 4 + Motor: 8 + Language: 35 = 50
    return sensory_total + cognition_total + motor_total + language_total


def interpret_sensory(vision: int, tactile: int, audition: int) -> list:
    """Generate human-readable sensory interpretation"""
    results = []
    
    vision_text = "Intact" if vision == 1 else "Impaired"
    results.append(SummarySection(
        label="Vision",
        value=vision_text,
        status="intact" if vision == 1 else "impaired"
    ))
    
    tactile_text = "Intact" if tactile == 1 else "Impaired"
    results.append(SummarySection(
        label="Tactile",
        value=tactile_text,
        status="intact" if tactile == 1 else "impaired"
    ))
    
    audition_text = "Intact" if audition == 1 else "Impaired"
    results.append(SummarySection(
        label="Audition",
        value=audition_text,
        status="intact" if audition == 1 else "impaired"
    ))
    
    return results


def interpret_cognition(place: int, person: int, time: int, attention: int, 
                       short_term: int, long_term: int) -> list:
    """Generate human-readable cognition interpretation"""
    results = []
    
    # Orientation
    orientation_intact = all([place == 1, person == 1, time == 1])
    if orientation_intact:
        results.append(SummarySection(
            label="Orientation (Place, Person, Time)",
            value="Intact",
            status="intact"
        ))
    else:
        missing = []
        if place == 0:
            missing.append("place")
        if person == 0:
            missing.append("person")
        if time == 0:
            missing.append("time")
        results.append(SummarySection(
            label="Orientation",
            value=f"Impaired (missing: {', '.join(missing)})",
            status="impaired"
        ))
    
    # Attention
    attention_text = "Intact" if attention == 1 else "Impaired"
    results.append(SummarySection(
        label="Attention",
        value=attention_text,
        status="intact" if attention == 1 else "impaired"
    ))
    
    # Memory
    memory_intact = short_term == 1 and long_term == 1
    if memory_intact:
        results.append(SummarySection(
            label="Memory (Short & Long-term)",
            value="Intact",
            status="intact"
        ))
    else:
        missing_mem = []
        if short_term == 0:
            missing_mem.append("short-term")
        if long_term == 0:
            missing_mem.append("long-term")
        results.append(SummarySection(
            label="Memory",
            value=f"Impaired ({', '.join(missing_mem)})",
            status="impaired"
        ))
    
    return results


def interpret_motor(mobility: str, upper_limb: int, lower_limb: int, fine_motor: int) -> list:
    """Generate human-readable motor interpretation"""
    results = []
    
    mobility_text = {
        "Ambulant": "Ambulant (Independent walking)",
        "Wheelchair": "Wheelchair dependent",
        "Bed": "Bed bound"
    }.get(mobility, "Unknown")
    
    results.append(SummarySection(
        label="Mobility",
        value=mobility_text,
        status="intact" if mobility == "Ambulant" else "impaired"
    ))
    
    limbs = []
    if upper_limb == 1:
        limbs.append("Upper")
    if lower_limb == 1:
        limbs.append("Lower")
    if fine_motor == 1:
        limbs.append("Fine motor")
    
    limbs_text = ", ".join(limbs) if limbs else "Limited function"
    limbs_status = "intact" if len(limbs) >= 3 else ("mild" if len(limbs) >= 1 else "severe")
    
    results.append(SummarySection(
        label="Motor Control",
        value=f"Functional: {limbs_text}" if limbs else "Severely impaired",
        status=limbs_status
    ))
    
    return results


def interpret_language(comprehension: int, verbal: int, non_verbal: int) -> list:
    """Generate human-readable language interpretation"""
    results = []
    
    if comprehension == 0:
        comp_text = "Severely impaired"
        comp_status = "severe"
    elif comprehension <= 3:
        comp_text = "Moderate impairment"
        comp_status = "moderate"
    elif comprehension <= 6:
        comp_text = "Mild impairment"
        comp_status = "mild"
    else:
        comp_text = "Intact"
        comp_status = "intact"
    
    results.append(SummarySection(
        label="Comprehension",
        value=comp_text,
        status=comp_status
    ))
    
    verbal_text = {0: "No verbal communication", 1: "Limited verbal", 2: "Full verbal"}.get(verbal, "Unknown")
    verbal_status = "intact" if verbal == 2 else ("mild" if verbal == 1 else "severe")
    results.append(SummarySection(
        label="Verbal Communication",
        value=verbal_text,
        status=verbal_status
    ))
    
    if non_verbal == 0:
        nv_text = "No non-verbal communication"
        nv_status = "severe"
    elif non_verbal <= 6:
        nv_text = "Limited non-verbal (gestures, expressions)"
        nv_status = "moderate"
    else:
        nv_text = "Full non-verbal communication"
        nv_status = "intact"
    
    results.append(SummarySection(
        label="Non-verbal Communication",
        value=nv_text,
        status=nv_status
    ))
    
    return results


def get_badge_info(final_score: int) -> tuple:
    """Get badge text and color based on score"""
    if final_score >= 40:
        return ("Normal", "green")
    elif final_score >= 25:
        return ("Moderate Impairment", "yellow")
    else:
        return ("Severe Impairment", "red")


def generate_summary(assessment) -> AssessmentSummary:
    """Generate complete human-readable assessment summary"""
    
    sensory = interpret_sensory(assessment.vision, assessment.tactile, assessment.audition)
    cognition = interpret_cognition(
        assessment.place, assessment.person, assessment.time,
        assessment.attention, assessment.short_term, assessment.long_term
    )
    motor = interpret_motor(
        assessment.mobility, assessment.upper_limb,
        assessment.lower_limb, assessment.fine_motor
    )
    language = interpret_language(
        assessment.comprehension, assessment.verbal, assessment.non_verbal
    )
    
    badge_text, badge_color = get_badge_info(assessment.final_score)
    
    return AssessmentSummary(
        sensory=sensory,
        cognition=cognition,
        motor=motor,
        language=language,
        final_score=assessment.final_score,
        badge=badge_text,
        badge_color=badge_color
    )
