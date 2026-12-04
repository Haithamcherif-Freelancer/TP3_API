using Microsoft.AspNetCore.Mvc;
using TP3_API.Models;
using TP3_API.Repositories;

namespace TP3_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VoitureController : ControllerBase
    {
        private readonly IVoitureRepository _voitureRepository;

        public VoitureController(IVoitureRepository voitureRepository)
        {
            _voitureRepository = voitureRepository;
        }

        [HttpGet("GetVoitures")]
        public async Task<ActionResult<List<Voiture>>> Get()
        {
            return Ok(await _voitureRepository.GetAllAsync());
        }

        [HttpGet("GetVoitureById/{id}")]
        public async Task<ActionResult<Voiture>> GetVoitureById(int id)
        {
            var voiture = await _voitureRepository.GetByIdAsync(id);
            if (voiture == null)
            {
                return NotFound();
            }

            return Ok(voiture);
        }

        [HttpPost("AddVoiture")]
        public async Task<ActionResult<Voiture>> AddVoiture(Voiture voiture)
        {
            if (voiture == null)
            {
                return BadRequest("Voiture cannot be null.");
            }
            if (string.IsNullOrWhiteSpace(voiture.Name))
            {
                return BadRequest("Name is required.");
            }

            await _voitureRepository.AddAsync(voiture);
            return CreatedAtAction(nameof(GetVoitureById), new { id = voiture.ID }, voiture);
        }

        [HttpPut("UpdateVoiture/{id}")]
        public async Task<IActionResult> UpdateVoiture(int id, Voiture updatedVoiture)
        {
            if (updatedVoiture == null)
            {
                return BadRequest("Voiture cannot be null.");
            }

            var voiture = await _voitureRepository.GetByIdAsync(id);
            if (voiture == null)
            {
                return NotFound();
            }

            voiture.Name = updatedVoiture.Name;
            voiture.Model = updatedVoiture.Model;
            await _voitureRepository.UpdateAsync(voiture);
            return NoContent();
        }

        [HttpDelete("DeleteVoiture/{id}")]
        public async Task<IActionResult> DeleteVoiture(int id)
        {
            var voiture = await _voitureRepository.GetByIdAsync(id);
            if (voiture == null)
            {
                return NotFound();
            }

            await _voitureRepository.DeleteAsync(voiture);
            return NoContent();
        }
    }
}
